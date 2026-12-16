import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import {
  CMS_PROJECTS_CACHE_TAG,
  cmsProjectCacheTag,
  isValidSlug,
} from "@/lib/cms";

const MAX_WEBHOOK_BODY_BYTES = 4096;
const DEFAULT_WEBHOOK_TTL_SECONDS = 60;
const HEX_SHA256_PATTERN = /^[a-f0-9]{64}$/;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

type RevalidatePayload = {
  event?: unknown;
  slug?: unknown;
  previousSlug?: unknown;
};

function getWebhookTtlSeconds(): number {
  const raw = process.env.CMS_REVALIDATE_WEBHOOK_TTL;
  if (!raw) {
    return DEFAULT_WEBHOOK_TTL_SECONDS;
  }

  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    return DEFAULT_WEBHOOK_TTL_SECONDS;
  }

  return Math.max(1, Math.min(300, Math.trunc(parsed)));
}

async function readBoundedText(
  request: NextRequest,
  maxBytes: number,
): Promise<{ ok: true; text: string } | { ok: false }> {
  const declaredLength = request.headers.get("content-length");
  if (declaredLength !== null) {
    const parsedLength = Number(declaredLength);
    if (!Number.isFinite(parsedLength) || parsedLength > maxBytes) {
      return { ok: false };
    }
  }

  if (!request.body) {
    return { ok: true, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (!value) {
        continue;
      }

      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return { ok: false };
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder("utf-8").decode(combined) };
}

function verifyWebhookSignature(options: {
  secret: string;
  timestampHeader: string | null;
  signatureHeader: string | null;
  method: string;
  requestUri: string;
  rawBody: string;
}): boolean {
  const {
    secret,
    timestampHeader,
    signatureHeader,
    method,
    requestUri,
    rawBody,
  } = options;

  if (
    !timestampHeader ||
    !signatureHeader ||
    !/^\d+$/.test(timestampHeader)
  ) {
    return false;
  }

  const timestamp = Number(timestampHeader);
  const nowSeconds = Math.floor(Date.now() / 1000);
  const ttlSeconds = getWebhookTtlSeconds();

  if (!Number.isSafeInteger(timestamp) || Math.abs(nowSeconds - timestamp) > ttlSeconds) {
    return false;
  }

  let provided = signatureHeader.trim().toLowerCase();
  if (provided.startsWith("sha256=")) {
    provided = provided.slice(7);
  }

  if (!HEX_SHA256_PATTERN.test(provided)) {
    return false;
  }

  const bodyHash = crypto
    .createHash("sha256")
    .update(rawBody, "utf8")
    .digest("hex");
  const canonicalPayload = `${timestamp}\n${method.toUpperCase()}\n${requestUri}\n${bodyHash}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(canonicalPayload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const providedBuf = Buffer.from(provided, "hex");

  return (
    expectedBuf.length === providedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, providedBuf)
  );
}

export async function POST(request: NextRequest): Promise<Response> {
  const secret = process.env.CMS_REVALIDATE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return Response.json(
      { error: "Webhook is not configured." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  const bodyResult = await readBoundedText(request, MAX_WEBHOOK_BODY_BYTES);
  if (!bodyResult.ok) {
    return Response.json(
      { error: "Payload too large." },
      { status: 413, headers: NO_STORE_HEADERS },
    );
  }

  const requestUri = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  const isAuthorized = verifyWebhookSignature({
    secret,
    timestampHeader: request.headers.get("x-timestamp"),
    signatureHeader: request.headers.get("x-signature"),
    method: "POST",
    requestUri,
    rawBody: bodyResult.text,
  });

  if (!isAuthorized) {
    return Response.json(
      { error: "Unauthorized." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  let payload: RevalidatePayload = {};
  if (bodyResult.text.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(bodyResult.text);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return Response.json(
          { error: "Invalid JSON payload." },
          { status: 400, headers: NO_STORE_HEADERS },
        );
      }
      payload = parsed as RevalidatePayload;
    } catch {
      return Response.json(
        { error: "Invalid JSON payload." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
  }

  const tagsToRevalidate = new Set<string>([CMS_PROJECTS_CACHE_TAG]);

  if (typeof payload.slug === "string" && payload.slug.trim() !== "") {
    const slug = payload.slug.trim();
    if (!isValidSlug(slug)) {
      return Response.json(
        { error: "Invalid slug format." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
    tagsToRevalidate.add(cmsProjectCacheTag(slug));
  }

  if (
    typeof payload.previousSlug === "string" &&
    payload.previousSlug.trim() !== ""
  ) {
    const previousSlug = payload.previousSlug.trim();
    if (!isValidSlug(previousSlug)) {
      return Response.json(
        { error: "Invalid previousSlug format." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
    tagsToRevalidate.add(cmsProjectCacheTag(previousSlug));
  }

  for (const tag of tagsToRevalidate) {
    revalidateTag(tag, { expire: 0 });
  }

  revalidatePath("/");
  revalidatePath("/projects");

  return Response.json(
    {
      revalidated: true,
      tags: Array.from(tagsToRevalidate),
    },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}
