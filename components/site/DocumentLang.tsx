"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { localeOfPath } from "@/content/i18n";

/**
 * Keeps <html lang> on the language of the route. Both languages share the
 * one root layout, so the attribute it renders cannot follow the route: the
 * static export is corrected after the build (scripts/localize-html-lang.mjs),
 * the restore script in app/layout.tsx covers a fresh load, and this covers
 * the client-side navigations — the language switch above all — that keep the
 * same <html> element.
 */
export function DocumentLang() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    document.documentElement.lang = localeOfPath(pathname);
  }, [pathname]);

  return null;
}
