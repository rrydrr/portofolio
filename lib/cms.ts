import "server-only";

import crypto from "node:crypto";
import fs from "node:fs";
import https from "node:https";
import tls from "node:tls";
import { cacheLife, cacheTag, io } from "next/cache";
import {
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
  type Project,
  type ProjectTranslation,
  type ProjectTranslations,
} from "@/lib/i18n";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";

type GetProjectsOptions = {
  featured?: boolean;
  limit?: number;
  locale?: Locale;
};

type RawCmsTranslation = {
  title?: unknown;
  description?: unknown;
  imageAlt?: unknown;
};

type RawCmsProject = {
  id?: unknown;
  title?: unknown;
  slug?: unknown;
  description?: unknown;
  tags?: unknown;
  href?: unknown;
  external?: unknown;
  imageSrc?: unknown;
  imageAlt?: unknown;
  featured?: unknown;
  sortOrder?: unknown;
  locale?: unknown;
  translations?: unknown;
};

type CmsProjectsResponse = {
  data?: unknown;
};

type CmsSingleProjectResponse = {
  data?: unknown;
};

type CmsConfig = {
  baseUrl: URL;
  secret: string;
  allowedMediaHosts: string[];
  caCertPem: string | null;
};

type BinaryFetchResult = {
  status: number;
  contentType: string;
  body: Uint8Array;
};

export const CMS_PROJECTS_CACHE_TAG = "cms:projects";

export function cmsProjectCacheTag(slug: string): string {
  return `cms:project:${slug.toLowerCase()}`;
}

const CMS_REQUEST_TIMEOUT_MS = 5000;
const CMS_JSON_MAX_BYTES = 2 * 1024 * 1024; // 2 MiB
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;
const VERSION_PATTERN = /^[a-f0-9]{12}$/;

const caCertCache = new Map<string, string | null>();

function loadCustomCaCert(certPath: string | undefined): string | null {
  const trimmed = certPath?.trim();
  if (!trimmed) {
    return null;
  }

  if (caCertCache.has(trimmed)) {
    return caCertCache.get(trimmed) ?? null;
  }

  try {
    const pem = fs.readFileSync(trimmed, "utf8");
    caCertCache.set(trimmed, pem);
    return pem;
  } catch {
    logCmsWarning("Failed to read CMS_API_CA_CERT_PATH file.");
    caCertCache.set(trimmed, null);
    return null;
  }
}

function getCmsConfig(): CmsConfig | null {
  const rawBaseUrl = process.env.CMS_API_URL?.trim();
  const secret = process.env.CMS_API_HMAC_SECRET?.trim();

  if (!rawBaseUrl || !secret) {
    return null;
  }

  let baseUrl: URL;
  try {
    baseUrl = new URL(rawBaseUrl.replace(/\/+$/, ""));
  } catch {
    logCmsWarning("Invalid CMS_API_URL configuration.");
    return null;
  }

  if (baseUrl.protocol !== "https:" && baseUrl.protocol !== "http:") {
    logCmsWarning("Unsupported CMS_API_URL protocol.");
    return null;
  }

  if (process.env.NODE_ENV === "production" && baseUrl.protocol !== "https:") {
    logCmsWarning("Refusing non-HTTPS CMS_API_URL in production.");
    return null;
  }

  const allowedMediaHosts = (process.env.CMS_MEDIA_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter((host) => host.length > 0);

  const caCertPem = loadCustomCaCert(process.env.CMS_API_CA_CERT_PATH);

  return { baseUrl, secret, allowedMediaHosts, caCertPem };
}

function logCmsWarning(message: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[cms] ${message}`);
  }
}

function formatErrorDetail(error: unknown): string {
  const err = error instanceof Error ? error : null;
  const cause =
    err && "cause" in err && err.cause instanceof Error ? err.cause : null;
  const errCode =
    err && "code" in err && typeof err.code === "string" ? err.code : null;
  const causeCode =
    cause && "code" in cause && typeof cause.code === "string"
      ? cause.code
      : null;

  return [
    err?.name ?? "UnknownError",
    errCode,
    err?.message,
    causeCode,
    cause?.message,
  ]
    .filter(Boolean)
    .join(": ");
}

function signCmsRequest(
  secret: string,
  method: string,
  requestUri: string,
  body = "",
): { timestamp: string; signature: string } {
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const bodyHash = crypto.createHash("sha256").update(body).digest("hex");
  const payload = `${timestamp}\n${method.toUpperCase()}\n${requestUri}\n${bodyHash}`;
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  return { timestamp, signature };
}

export function isValidSlug(value: string): boolean {
  return value.length > 0 && value.length <= 255 && SLUG_PATTERN.test(value);
}

export function isValidMediaVersion(value: string): boolean {
  return VERSION_PATTERN.test(value);
}

function sanitizeHref(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }

  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) {
    return null;
  }

  // Allow safe internal paths, rejecting protocol-relative URLs like "//evil.com".
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (
    host === "localhost" ||
    host === "::1" ||
    host === "0.0.0.0" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local")
  ) {
    return true;
  }

  // IPv4 private, loopback, link-local (including cloud metadata 169.254.169.254), and CGNAT ranges.
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  // IPv6 ULA (fc00::/7) and link-local (fe80::/10)
  if (/^(fc|fd|fe[89ab])[0-9a-f]*:/i.test(host)) {
    return true;
  }

  return false;
}

function matchesHostPattern(hostname: string, pattern: string): boolean {
  const normalizedHost = hostname.toLowerCase();
  const normalizedPattern = pattern.toLowerCase();

  if (normalizedPattern.startsWith("*.")) {
    const suffix = normalizedPattern.slice(1); // includes leading "."
    return (
      normalizedHost.endsWith(suffix) &&
      normalizedHost.length > suffix.length
    );
  }

  return normalizedHost === normalizedPattern;
}

function validateUpstreamMediaUrl(
  rawUrl: unknown,
  config: CmsConfig,
): URL | null {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.username || parsed.password) {
    return null;
  }

  const sameAsCmsOrigin = parsed.origin === config.baseUrl.origin;

  if (parsed.protocol !== "https:") {
    // Allow HTTP only if explicitly matching local non-production CMS origin.
    if (
      !(
        parsed.protocol === "http:" &&
        sameAsCmsOrigin &&
        process.env.NODE_ENV !== "production"
      )
    ) {
      return null;
    }
  }

  if (sameAsCmsOrigin) {
    return parsed;
  }

  if (isPrivateOrLocalHostname(parsed.hostname)) {
    return null;
  }

  const isAllowed = config.allowedMediaHosts.some((pattern) =>
    matchesHostPattern(parsed.hostname, pattern),
  );

  return isAllowed ? parsed : null;
}

function computeMediaVersion(
  slug: string,
  mediaPathname: string,
  secret: string,
): string {
  return crypto
    .createHmac("sha256", secret)
    .update(`media:${slug}:${mediaPathname}`)
    .digest("hex")
    .slice(0, 12);
}

function buildProxiedImagePath(
  slug: string,
  rawImageSrc: unknown,
  config: CmsConfig,
): string | null {
  const validated = validateUpstreamMediaUrl(rawImageSrc, config);
  if (!validated) {
    return null;
  }

  const version = computeMediaVersion(slug, validated.pathname, config.secret);
  return `/media/projects/${encodeURIComponent(slug)}/${version}`;
}

function parseRawTranslation(raw: unknown): ProjectTranslation {
  if (!raw || typeof raw !== "object") {
    return { title: "", description: "", imageAlt: null };
  }

  const entry = raw as RawCmsTranslation;
  const title = typeof entry.title === "string" ? entry.title.trim() : "";
  const description =
    typeof entry.description === "string" ? entry.description.trim() : "";
  const imageAlt =
    typeof entry.imageAlt === "string" && entry.imageAlt.trim()
      ? entry.imageAlt.trim()
      : null;

  return { title, description, imageAlt };
}

function normalizeTranslations(
  record: RawCmsProject,
  fallbackTitle: string,
  fallbackDescription: string,
  fallbackImageAlt: string | null,
): ProjectTranslations | null {
  const rawMap =
    record.translations && typeof record.translations === "object"
      ? (record.translations as Record<string, unknown>)
      : null;

  const rawEn = parseRawTranslation(rawMap?.en);
  const rawId = parseRawTranslation(rawMap?.id);

  const enTitle = rawEn.title || fallbackTitle || rawId.title;
  const enDescription =
    rawEn.description || fallbackDescription || rawId.description;
  const enImageAlt = rawEn.imageAlt ?? fallbackImageAlt ?? rawId.imageAlt;

  const idTitle = rawId.title || enTitle;
  const idDescription = rawId.description || enDescription;
  const idImageAlt = rawId.imageAlt ?? enImageAlt;

  if (!enTitle || !enDescription) {
    return null;
  }

  return {
    en: {
      title: enTitle,
      description: enDescription,
      imageAlt: enImageAlt,
    },
    id: {
      title: idTitle,
      description: idDescription,
      imageAlt: idImageAlt,
    },
  };
}

function normalizeProject(
  raw: unknown,
  config: CmsConfig,
  preferredLocale: Locale = DEFAULT_LOCALE,
): Project | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const record = raw as RawCmsProject;
  const fallbackTitle =
    typeof record.title === "string" ? record.title.trim() : "";
  const fallbackDescription =
    typeof record.description === "string" ? record.description.trim() : "";
  const fallbackImageAlt =
    typeof record.imageAlt === "string" && record.imageAlt.trim()
      ? record.imageAlt.trim()
      : null;
  const slug = typeof record.slug === "string" ? record.slug.trim() : "";

  const translations = normalizeTranslations(
    record,
    fallbackTitle,
    fallbackDescription,
    fallbackImageAlt,
  );

  if (!translations) {
    return null;
  }

  const activeLocale = isLocale(record.locale)
    ? record.locale
    : preferredLocale;
  const active = translations[activeLocale];

  const tags = Array.isArray(record.tags)
    ? record.tags
        .filter((tag): tag is string => typeof tag === "string")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)
    : [];

  const validSlug = isValidSlug(slug) ? slug : undefined;
  const imageSrc = validSlug
    ? buildProxiedImagePath(validSlug, record.imageSrc, config)
    : null;

  return {
    slug: validSlug,
    title: active.title,
    description: active.description,
    tags,
    href: sanitizeHref(record.href),
    external: Boolean(record.external),
    imageSrc,
    imageAlt: active.imageAlt,
    translations,
  };
}

function httpsGetWithPinnedCa(
  url: URL,
  options: {
    headers: Record<string, string>;
    caCertPem: string;
    timeoutMs: number;
    maxBytes: number;
  },
): Promise<BinaryFetchResult> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      {
        method: "GET",
        headers: options.headers,
        ca: [...tls.rootCertificates, options.caCertPem],
        rejectUnauthorized: true,
        timeout: options.timeoutMs,
      },
      (res) => {
        const status = res.statusCode ?? 0;

        // Refuse redirects to prevent credential/SSRF leakage.
        if (status >= 300 && status < 400) {
          res.resume();
          reject(new Error("Unexpected redirect from upstream"));
          return;
        }

        const declaredLength = res.headers["content-length"];
        if (typeof declaredLength === "string") {
          const parsedLength = Number(declaredLength);
          if (!Number.isFinite(parsedLength) || parsedLength > options.maxBytes) {
            res.resume();
            reject(new Error("Upstream response exceeded size limit"));
            return;
          }
        }

        const chunks: Buffer[] = [];
        let total = 0;

        res.on("data", (chunk: Buffer) => {
          total += chunk.byteLength;
          if (total > options.maxBytes) {
            res.destroy();
            reject(new Error("Upstream response exceeded size limit"));
            return;
          }
          chunks.push(chunk);
        });

        res.on("end", () => {
          const rawContentType =
            typeof res.headers["content-type"] === "string"
              ? res.headers["content-type"]
              : "";
          const contentType =
            rawContentType.split(";")[0]?.trim().toLowerCase() ?? "";
          const combined = Buffer.concat(chunks, total);

          resolve({
            status,
            contentType,
            body: new Uint8Array(
              combined.buffer,
              combined.byteOffset,
              combined.byteLength,
            ),
          });
        });

        res.on("error", reject);
      },
    );

    req.on("timeout", () => {
      req.destroy(new Error("Upstream request timed out"));
    });
    req.on("error", reject);
    req.end();
  });
}

async function readBoundedWebStream(
  stream: ReadableStream<Uint8Array>,
  maxBytes: number,
): Promise<Uint8Array | null> {
  const reader = stream.getReader();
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
        return null;
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const output = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return output;
}

async function fetchCmsJson<T>(
  config: CmsConfig,
  apiPath: string,
  query?: URLSearchParams,
  cacheMode?: RequestCache,
): Promise<T | null> {
  const basePath = config.baseUrl.pathname.replace(/\/+$/, "");
  const queryString = query?.toString() ?? "";
  const fullPath = `${basePath}${apiPath}`;
  const targetUrl = new URL(
    `${fullPath}${queryString ? `?${queryString}` : ""}`,
    config.baseUrl.origin,
  );
  const requestUri = `${targetUrl.pathname}${targetUrl.search}`;
  const { timestamp, signature } = signCmsRequest(
    config.secret,
    "GET",
    requestUri,
  );
  const headers = {
    Accept: "application/json",
    "X-Timestamp": timestamp,
    "X-Signature": signature,
  };

  try {
    if (targetUrl.protocol === "https:" && config.caCertPem) {
      const response = await httpsGetWithPinnedCa(targetUrl, {
        headers,
        caCertPem: config.caCertPem,
        timeoutMs: CMS_REQUEST_TIMEOUT_MS,
        maxBytes: CMS_JSON_MAX_BYTES,
      });

      if (response.status < 200 || response.status >= 300) {
        logCmsWarning(
          `CMS responded with HTTP ${response.status} for ${apiPath}`,
        );
        return null;
      }

      const text = Buffer.from(response.body).toString("utf8");
      return JSON.parse(text) as T;
    }

    const fetchOptions: RequestInit = {
      method: "GET",
      headers,
      redirect: "error",
      signal: AbortSignal.timeout(CMS_REQUEST_TIMEOUT_MS),
    };

    if (cacheMode) {
      fetchOptions.cache = cacheMode;
    }

    const response = await fetch(targetUrl.toString(), fetchOptions);

    if (!response.ok) {
      logCmsWarning(`CMS responded with HTTP ${response.status} for ${apiPath}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    logCmsWarning(
      `CMS request failed for ${apiPath} (${formatErrorDetail(error)})`,
    );
    return null;
  }
}

export async function getCmsProjects(
  options: GetProjectsOptions = {},
): Promise<Project[]> {
  "use cache";
  cacheTag(CMS_PROJECTS_CACHE_TAG);

  const fallbackBase = options.featured ? FEATURED_PROJECTS : PROJECTS;
  const fallback =
    typeof options.limit === "number"
      ? fallbackBase.slice(0, Math.max(0, options.limit))
      : fallbackBase;

  const config = getCmsConfig();
  if (!config) {
    cacheLife("minutes");
    return fallback;
  }

  const locale = options.locale ?? DEFAULT_LOCALE;
  const params = new URLSearchParams();
  params.set("locale", locale);
  if (options.featured) {
    params.set("featured", "1");
  }
  if (typeof options.limit === "number" && Number.isFinite(options.limit)) {
    const clamped = Math.max(1, Math.min(50, Math.trunc(options.limit)));
    params.set("limit", String(clamped));
  }

  const json = await fetchCmsJson<CmsProjectsResponse>(
    config,
    "/api/v1/projects",
    params,
  );

  if (!json || !Array.isArray(json.data)) {
    // Shorter lifetime on fallback so the cache self-heals quickly if CMS recovers.
    cacheLife("minutes");
    return fallback;
  }

  cacheLife("hours");

  return json.data
    .map((item) => normalizeProject(item, config, locale))
    .filter((item): item is Project => item !== null);
}

export async function getCmsProjectBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Project | null> {
  "use cache";
  cacheTag(CMS_PROJECTS_CACHE_TAG);

  if (!isValidSlug(slug)) {
    cacheLife("minutes");
    return null;
  }

  cacheTag(cmsProjectCacheTag(slug));

  const config = getCmsConfig();
  if (!config) {
    cacheLife("minutes");
    return null;
  }

  const params = new URLSearchParams();
  params.set("locale", locale);

  const json = await fetchCmsJson<CmsSingleProjectResponse>(
    config,
    `/api/v1/projects/${encodeURIComponent(slug)}`,
    params,
  );

  if (!json?.data) {
    cacheLife("minutes");
    return null;
  }

  cacheLife("hours");
  return normalizeProject(json.data, config, locale);
}

export async function fetchCmsProjectMedia(
  slug: string,
  version: string,
  options: {
    allowedMimeTypes: ReadonlySet<string>;
    maxBytes: number;
    timeoutMs: number;
  },
): Promise<
  | { ok: true; contentType: string; body: Uint8Array }
  | { ok: false; status: 404 | 502 }
> {
  await io();

  if (!isValidSlug(slug) || !isValidMediaVersion(version)) {
    return { ok: false, status: 404 };
  }

  const config = getCmsConfig();
  if (!config) {
    return { ok: false, status: 404 };
  }

  const json = await fetchCmsJson<CmsSingleProjectResponse>(
    config,
    `/api/v1/projects/${encodeURIComponent(slug)}`,
    undefined,
    "no-store",
  );

  if (!json?.data || typeof json.data !== "object") {
    return { ok: false, status: 404 };
  }

  const raw = json.data as RawCmsProject;
  const upstreamUrl = validateUpstreamMediaUrl(raw.imageSrc, config);
  if (!upstreamUrl) {
    return { ok: false, status: 404 };
  }

  const expectedVersion = computeMediaVersion(
    slug,
    upstreamUrl.pathname,
    config.secret,
  );

  const expectedBuf = Buffer.from(expectedVersion, "utf8");
  const providedBuf = Buffer.from(version, "utf8");
  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return { ok: false, status: 404 };
  }

  const headers = {
    Accept: "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.1",
  };

  try {
    if (
      upstreamUrl.protocol === "https:" &&
      upstreamUrl.origin === config.baseUrl.origin &&
      config.caCertPem
    ) {
      const response = await httpsGetWithPinnedCa(upstreamUrl, {
        headers,
        caCertPem: config.caCertPem,
        timeoutMs: options.timeoutMs,
        maxBytes: options.maxBytes,
      });

      if (response.status < 200 || response.status >= 300) {
        return { ok: false, status: 404 };
      }

      if (!options.allowedMimeTypes.has(response.contentType)) {
        return { ok: false, status: 502 };
      }

      return {
        ok: true,
        contentType: response.contentType,
        body: response.body,
      };
    }

    const upstream = await fetch(upstreamUrl.toString(), {
      method: "GET",
      headers,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(options.timeoutMs),
    });

    if (!upstream.ok || !upstream.body) {
      return { ok: false, status: 404 };
    }

    const rawContentType = upstream.headers.get("content-type") ?? "";
    const contentType =
      rawContentType.split(";")[0]?.trim().toLowerCase() ?? "";

    if (!options.allowedMimeTypes.has(contentType)) {
      await upstream.body.cancel();
      return { ok: false, status: 502 };
    }

    const declaredLength = upstream.headers.get("content-length");
    if (declaredLength !== null) {
      const parsedLength = Number(declaredLength);
      if (!Number.isFinite(parsedLength) || parsedLength > options.maxBytes) {
        await upstream.body.cancel();
        return { ok: false, status: 502 };
      }
    }

    const bytes = await readBoundedWebStream(upstream.body, options.maxBytes);
    if (!bytes) {
      return { ok: false, status: 502 };
    }

    return { ok: true, contentType, body: bytes };
  } catch (error) {
    logCmsWarning(`Media fetch failed (${formatErrorDetail(error)})`);
    return { ok: false, status: 502 };
  }
}
