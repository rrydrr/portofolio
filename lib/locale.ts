"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n";

export type { Locale };
export { DEFAULT_LOCALE, isLocale };

export const LOCALE_STORAGE_KEY = "locale";
const LOCALE_CHANGE_EVENT = "locale-change";

function subscribeToLocale(callback: () => void): () => void {
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getClientLocaleSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors (e.g. restricted private browsing).
  }

  const docLang = document.documentElement.lang?.toLowerCase();
  if (isLocale(docLang)) {
    return docLang;
  }

  return DEFAULT_LOCALE;
}

function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function setLocale(next: Locale): void {
  document.documentElement.lang = next;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors.
  }
  window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

export function useLocale(): Locale {
  return useSyncExternalStore(
    subscribeToLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot,
  );
}
