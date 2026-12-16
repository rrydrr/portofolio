"use client";

import { GlobeIcon } from "@phosphor-icons/react/ssr";
import { setLocale, useLocale } from "@/lib/locale";

/**
 * Switches the active site language between English (EN) and Indonesian (ID).
 */
export function LanguageSwitcher() {
  const locale = useLocale();
  const nextLocale = locale === "id" ? "en" : "id";

  function toggleLocale() {
    setLocale(nextLocale);
  }

  const label =
    locale === "id"
      ? "Ganti bahasa ke English (saat ini ID)"
      : "Switch language to Bahasa Indonesia (current EN)";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 font-mono text-xs leading-none font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
    >
      <GlobeIcon size={16} aria-hidden="true" />
      <span>{locale.toUpperCase()}</span>
    </button>
  );
}
