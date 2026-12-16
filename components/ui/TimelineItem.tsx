import type { ReactNode } from "react";

export type TimelineEntry = {
  key?: string;
  period: ReactNode;
  title: ReactNode;
  organization: ReactNode;
  description: ReactNode;
};

type TimelineItemProps = {
  entry: TimelineEntry;
  className?: string;
};

export function TimelineItem({ entry, className = "" }: TimelineItemProps) {
  return (
    <article
      className={`grid gap-2 rounded-xl border border-foreground/10 p-5 sm:grid-cols-[180px_1fr] sm:gap-6 ${className}`}
    >
      <p className="font-mono text-xs text-foreground/55 sm:pt-1">
        {entry.period}
      </p>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {entry.title}
        </h3>
        <p className="font-mono text-xs text-foreground/65">
          {entry.organization}
        </p>
        <p className="mt-1 text-sm leading-6 text-foreground/65">
          {entry.description}
        </p>
      </div>
    </article>
  );
}
