"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PageLoader } from "@/components/ui/PageLoader";

const NAVIGATION_TIMEOUT_MS = 10000;

/**
 * Displays a PropagateLoader overlay during client-side route transitions.
 */
export function NavigationLoader() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isNavigating, setIsNavigating] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isNavigating) {
      setIsNavigating(false);
    }
  }

  useEffect(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    function clearSafetyTimeout() {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      if (
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) {
        return;
      }

      if (nextUrl.pathname === window.location.pathname) {
        clearSafetyTimeout();
        setIsNavigating(false);
        return;
      }

      clearSafetyTimeout();
      setIsNavigating(true);
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        setIsNavigating(false);
      }, NAVIGATION_TIMEOUT_MS);
    }

    function handlePopState() {
      clearSafetyTimeout();
      setIsNavigating(false);
    }

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
      clearSafetyTimeout();
    };
  }, []);

  if (!isNavigating) {
    return null;
  }

  return <PageLoader overlay />;
}
