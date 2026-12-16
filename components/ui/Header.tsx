"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListIcon, XIcon } from "@phosphor-icons/react/ssr";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLocale } from "@/lib/locale";

export type NavItem = {
    label: string;
    labelId?: string;
    href: string;
};

const DEFAULT_NAV_ITEMS: NavItem[] = [
    { label: "Home", labelId: "Beranda", href: "/" },
    { label: "Projects", labelId: "Proyek", href: "/projects" },
    { label: "About", labelId: "Tentang", href: "/about" },
    { label: "Contact", labelId: "Kontak", href: "/contact" },
];

type HeaderProps = {
    brand?: string;
    items?: NavItem[];
};

export function Header({
    brand = "rrydrr",
    items = DEFAULT_NAV_ITEMS,
}: HeaderProps) {
    const pathname = usePathname();
    const locale = useLocale();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                <Link
                    href="/"
                    className="inline-flex h-9 items-center font-mono text-base leading-none font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
                >
                    {brand}
                </Link>

                <div className="flex items-center gap-4">
                    {/* Desktop navigation */}
                    <nav aria-label="Main navigation" className="hidden items-center gap-6 sm:flex">
                        {items.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`inline-flex h-9 items-center text-sm leading-none transition-colors ${isActive
                                            ? "font-medium text-foreground"
                                            : "text-foreground/60 hover:text-foreground"
                                        }`}
                                >
                                    {locale === "id" ? (item.labelId ?? item.label) : item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <span
                        aria-hidden="true"
                        className="hidden h-4 w-px bg-foreground/15 sm:block"
                    />

                    <div className="hidden items-center gap-1 sm:flex">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground sm:hidden"
                    >
                        {mobileOpen ? <XIcon size={20} /> : <ListIcon size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile navigation */}
            <div
                id="mobile-nav"
                inert={!mobileOpen}
                aria-hidden={!mobileOpen}
                className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none sm:hidden ${
                    mobileOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="min-h-0">
                    <nav
                        aria-label="Mobile navigation"
                        className="border-t border-foreground/10 bg-background px-6 py-4"
                    >
                        <ul className="flex flex-col gap-3">
                            {items.map((item) => {
                                const isActive =
                                    item.href === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(item.href);

                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className={`block py-1 text-sm transition-colors ${isActive
                                                    ? "font-medium text-foreground"
                                                    : "text-foreground/60 hover:text-foreground"
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="mt-3 flex items-center justify-between border-t border-foreground/10 pt-3">
                            <LanguageSwitcher />
                            <ThemeToggle />
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
