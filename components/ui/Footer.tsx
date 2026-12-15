import Link from "next/link";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const DEFAULT_LINKS: FooterLink[] = [
  { label: "GitHub", href: "https://github.com/rrydrr", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rrydrr",
    external: true,
  },
  { label: "Contact", href: "/contact" },
];

type FooterProps = {
  brand?: string;
  links?: FooterLink[];
};

export function Footer({
  brand = "rrydrr",
  links = DEFAULT_LINKS,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <p className="font-mono text-xs text-foreground/60">
          © {year} {brand}. All rights reserved.
        </p>

        <nav aria-label="Footer navigation" className="flex items-center gap-6">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </footer>
  );
}
