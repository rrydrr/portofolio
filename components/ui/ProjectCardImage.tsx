"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import PropagateLoader from "react-spinners/PropagateLoader";
import { useLocale } from "@/lib/locale";

type ProjectCardImageProps = {
  src: string;
  alt: string;
  eager?: boolean;
};

type ImageLoadStatus = "loading" | "loaded" | "error";

const LOADER_SIZE = 8;

/**
 * Renders a project preview image with a loading state and smooth fade-in.
 */
export function ProjectCardImage({
  src,
  alt,
  eager = true,
}: ProjectCardImageProps) {
  const locale = useLocale();
  const [prevSrc, setPrevSrc] = useState(src);
  const [status, setStatus] = useState<ImageLoadStatus>("loading");

  if (prevSrc !== src) {
    setPrevSrc(src);
    setStatus("loading");
  }

  // Handle images that already finished loading from cache before hydration.
  const handleImageRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) {
      setStatus(node.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  const isLoading = status === "loading";
  const isLoaded = status === "loaded";

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-foreground/[.06]">
      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-foreground/[.04] animate-pulse"
        >
          <PropagateLoader
            color="var(--foreground)"
            size={LOADER_SIZE}
            speedMultiplier={1}
            aria-label={`Loading ${alt}`}
            cssOverride={{
              opacity: 0.65,
              transform: `translate(-${LOADER_SIZE / 2}px, -${LOADER_SIZE / 2}px)`,
            }}
          />
          <span className="sr-only">
            {locale === "id" ? "Memuat gambar..." : "Loading image..."}
          </span>
        </div>
      )}

      {status === "error" ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-foreground/[.05] font-mono text-xs text-foreground/45"
        >
          {locale === "id" ? "Gambar tidak tersedia" : "Image unavailable"}
        </div>
      ) : (
        <Image
          ref={handleImageRef}
          src={src}
          alt={alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`object-cover transition-[opacity,transform] duration-300 group-hover:scale-[1.02] ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
