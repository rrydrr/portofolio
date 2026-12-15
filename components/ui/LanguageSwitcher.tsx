"use client";

import { useState } from "react";
import { GlobeIcon } from "@phosphor-icons/react/ssr";

type Locale = "en" | "id";

/**
 * Placeholder language switcher button for the header.
 */
export function LanguageSwitcher() {
  const [locale, setLocale] = useState<Locale>("id");

  function toggleLocale() {
    setLocale((prev) => (prev === "id" ? "en" : "id"));
  }

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={`Switch language, current ${locale.toUpperCase()} (placeholder)`}
      title="Language switcher (placeholder)"
      className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 font-mono text-xs leading-none font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
    >
      <GlobeIcon size={16} aria-hidden="true" />
      <span>{locale.toUpperCase()}</span>
    </button>
  );
}
