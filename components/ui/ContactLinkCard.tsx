import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

type ContactLinkCardProps = {
  channel: ContactChannel;
  className?: string;
};

export function ContactLinkCard({
  channel,
  className = "",
}: ContactLinkCardProps) {
  const cardClasses = `group flex items-center justify-between gap-4 rounded-xl border border-foreground/10 p-4 transition-colors hover:border-foreground/25 ${className}`;

  const content = (
    <>
      <div className="flex items-center gap-3.5">
        {channel.icon && (
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[.03] text-foreground/80">
            {channel.icon}
          </span>
        )}
        <div className="flex flex-col">
          <span className="font-mono text-xs text-foreground/55">
            {channel.label}
          </span>
          <span className="text-sm font-medium text-foreground">
            {channel.value}
          </span>
        </div>
      </div>

      <ArrowUpRightIcon
        size={18}
        aria-hidden="true"
        className="shrink-0 text-foreground/45 transition-colors group-hover:text-foreground"
      />
    </>
  );

  if (channel.external) {
    return (
      <a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={channel.href} className={cardClasses}>
      {content}
    </Link>
  );
}
