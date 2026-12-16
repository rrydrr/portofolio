import type { ReactNode } from "react";
import Link from "next/link";
import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LocalizedText } from "@/components/ui/LocalizedText";

export type FooterLink = {
  label: string;
  labelNode?: ReactNode;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

const DEFAULT_LINKS: FooterLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/rrydrr",
    external: true,
    icon: <GithubLogoIcon size={16} aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rrydrr",
    external: true,
    icon: <LinkedinLogoIcon size={16} aria-hidden="true" />,
  },
  {
    label: "Contact",
    labelNode: <LocalizedText en="Contact" id="Kontak" />,
    href: "/contact",
    icon: <EnvelopeSimpleIcon size={16} aria-hidden="true" />,
  },
];

type FooterProps = {
  brand?: string;
  links?: FooterLink[];
};

export function Footer({
  brand = "rrydrr",
  links = DEFAULT_LINKS,
}: FooterProps) {
  return (
    <footer className="mt-auto w-full border-t border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <p className="font-mono text-xs text-foreground/60">
          © <CurrentYear /> {brand}.{" "}
          <LocalizedText en="All rights reserved." id="Hak cipta dilindungi." />
        </p>

        <nav aria-label="Footer navigation" className="flex items-center gap-6">
          {links.map((link) => {
            const content = (
              <>
                {link.icon}
                <span>{link.labelNode ?? link.label}</span>
              </>
            );

            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                {content}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1.5 text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
