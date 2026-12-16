"use client";

import PropagateLoader from "react-spinners/PropagateLoader";

type PageLoaderProps = {
  overlay?: boolean;
  size?: number;
};

/**
 * Centered PropagateLoader spinner styled with the app's theme foreground color.
 */
export function PageLoader({ overlay = false, size = 12 }: PageLoaderProps) {
  const half = size / 2;

  return (
    <div
      role="status"
      aria-live="polite"
      className={
        overlay
          ? "fixed inset-0 z-40 flex items-center justify-center bg-background/75 backdrop-blur-[2px]"
          : "flex min-h-[50vh] w-full flex-1 items-center justify-center"
      }
    >
      <PropagateLoader
        color="var(--foreground)"
        size={size}
        speedMultiplier={1}
        aria-label="Loading page"
        cssOverride={{
          transform: `translate(-${half}px, -${half}px)`,
        }}
      />
      <span className="sr-only">Loading page...</span>
    </div>
  );
}
