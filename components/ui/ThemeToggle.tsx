"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/ssr";

const THEME_CHANGE_EVENT = "theme-change";

function subscribeToMounted() {
  return () => {};
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

/**
 * Toggles light/dark theme via the `.dark` class on `<html>` and persists to `localStorage`.
 */
export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    subscribeToMounted,
    () => true,
    getServerSnapshot,
  );
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getIsDarkSnapshot,
    getServerSnapshot,
  );

  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  const label = mounted
    ? isDark
      ? "Switch to light mode"
      : "Switch to dark mode"
    : "Toggle theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
    >
      {mounted ? (
        isDark ? (
          <SunIcon size={18} aria-hidden="true" />
        ) : (
          <MoonIcon size={18} aria-hidden="true" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
