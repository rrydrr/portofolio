"use client";

import { useLocale } from "@/lib/locale";

type LocalizedTextProps = {
  en: string;
  id: string;
};

/**
 * Renders English or Indonesian copy based on the active client locale,
 * matching the default English snapshot during SSR/hydration.
 */
export function LocalizedText({ en, id }: LocalizedTextProps) {
  const locale = useLocale();
  return <>{locale === "id" ? id : en}</>;
}
