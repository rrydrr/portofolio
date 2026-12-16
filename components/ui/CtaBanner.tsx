import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";

type CtaBannerProps = {
  title: ReactNode;
  description: ReactNode;
  actionLabel: ReactNode;
  actionHref: string;
  className?: string;
};

export function CtaBanner({
  title,
  description,
  actionLabel,
  actionHref,
  className = "",
}: CtaBannerProps) {
  return (
    <section
      className={`flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/10 p-6 sm:flex-row sm:items-center sm:p-8 ${className}`}
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="text-sm leading-6 text-foreground/65">{description}</p>
      </div>
      <Link
        href={actionHref}
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        {actionLabel}
        <ArrowRightIcon size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
