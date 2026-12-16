import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  headingId?: string;
  actionLabel?: ReactNode;
  actionHref?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  headingId,
  actionLabel,
  actionHref,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex items-end justify-between gap-4 border-b border-foreground/10 pb-4 ${className}`}
    >
      <div>
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/50">
            {eyebrow}
          </p>
        )}
        <h2
          id={headingId}
          className="mt-1 text-2xl font-semibold tracking-tight text-foreground"
        >
          {title}
        </h2>
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        >
          {actionLabel}
          <ArrowRightIcon size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
