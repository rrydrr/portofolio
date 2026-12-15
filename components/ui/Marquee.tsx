import type { ReactNode } from "react";
import "./marquee.css";

type MarqueeProps = {
  children: ReactNode;
  compact?: boolean;
  className?: string;
};

/**
 * Container for one or more MarqueeTrack rows with horizontal edge fade and blur.
 */
export function Marquee({ children, compact = false, className = "" }: MarqueeProps) {
  return (
    <div
      className={`relative flex min-w-0 flex-col justify-center gap-3 overflow-hidden ${
        compact
          ? "py-0.5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          : "py-2 [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 backdrop-blur-[2px] [mask-image:linear-gradient(to_right,black,transparent)] ${
          compact ? "w-6" : "w-12"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 backdrop-blur-[2px] [mask-image:linear-gradient(to_left,black,transparent)] ${
          compact ? "w-6" : "w-12"
        }`}
      />
      {children}
    </div>
  );
}

type MarqueeTrackProps = {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
};

/**
 * Seamless horizontally scrolling track that duplicates its children for infinite looping.
 */
export function MarqueeTrack({
  children,
  reverse = false,
  pauseOnHover = true,
  className = "",
}: MarqueeTrackProps) {
  return (
    <div
      className={`flex w-max ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      } ${
        pauseOnHover ? "hover:[animation-play-state:paused]" : ""
      } motion-reduce:animate-none ${className}`}
    >
      <div className="flex shrink-0 items-center gap-2.5 pr-2.5">{children}</div>
      <div aria-hidden="true" className="flex shrink-0 items-center gap-2.5 pr-2.5">
        {children}
      </div>
    </div>
  );
}
