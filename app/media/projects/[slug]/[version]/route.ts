import { fetchCmsProjectMedia } from "@/lib/cms";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MiB (CMS upload cap is 4 MiB)
const MEDIA_FETCH_TIMEOUT_MS = 8000;

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string; version: string }> },
): Promise<Response> {
  const { slug, version } = await context.params;
  const result = await fetchCmsProjectMedia(slug, version, {
    allowedMimeTypes: ALLOWED_IMAGE_MIME_TYPES,
    maxBytes: MAX_IMAGE_BYTES,
    timeoutMs: MEDIA_FETCH_TIMEOUT_MS,
  });

  if (!result.ok) {
    return new Response(
      result.status === 404 ? "Not Found" : "Bad Gateway",
      {
        status: result.status,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  }

  return new Response(Buffer.from(result.body), {
    status: 200,
    headers: {
      "Content-Type": result.contentType,
      "Content-Length": String(result.body.byteLength),
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Referrer-Policy": "no-referrer",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}
