import type { Metadata } from "next";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

/**
 * English lives at the root of the tree, French under /fr. Keeping English
 * unprefixed preserves the URLs of the app documents (/primz/privacy,
 * /primz/terms, /lance/privacy, /lance/terms), which the app stores reference.
 */
export const defaultLocale: Locale = "en";

/**
 * The app documents of the legal section, by dictionary key. They sit under
 * the app's own prefix rather than /legal, so whoever needs the section as a
 * whole — the footer's column, the header's active state — lists them here.
 */
export const LEGAL_DOCS = [
  { key: "primzPrivacy", path: "/primz/privacy" },
  { key: "primzTerms", path: "/primz/terms" },
  { key: "lancePrivacy", path: "/lance/privacy" },
  { key: "lanceTerms", path: "/lance/terms" },
] as const;

export const SITE_URL = "https://codeandsorcery.fr";
export const CONTACT_EMAIL = "contact@codeandsorcery.fr";

export const SOCIALS = {
  github: "https://github.com/Varadiell",
  org: "https://github.com/Code-and-Sorcery",
  linkedin: "https://www.linkedin.com/in/williamsimonvezo/",
  resume: "https://varadiell.github.io/CurriculumVitae/",
} as const;

/** Turns a locale-agnostic route into the real path for `locale`. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  if (locale === defaultLocale) return clean || "/";
  return `/fr${clean}`;
}

/** Which language a path is in, by its prefix. */
export function localeOfPath(pathname: string): Locale {
  return pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
}

/** The same page in the other language — powers the locale switch. */
export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

/**
 * Given the current pathname, returns the same page in the other locale.
 * Used by the locale switch, which only knows the URL it is sitting on.
 */
export function swapLocaleInPath(pathname: string): {
  href: string;
  target: Locale;
} {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (localeOfPath(path) === "fr") {
    return { href: path.slice(3) || "/", target: "en" };
  }
  return { href: `/fr${path === "/" ? "" : path}`, target: "fr" };
}

/** Canonical + hreflang set for a locale-agnostic route. */
export function alternatesFor(path: string, locale: Locale) {
  const languages = {
    en: `${SITE_URL}${localizePath(path, "en")}`,
    fr: `${SITE_URL}${localizePath(path, "fr")}`,
    "x-default": `${SITE_URL}${localizePath(path, "en")}`,
  };
  return { canonical: languages[locale], languages };
}

/** Shared metadata builder for every page in the site. */
export function pageMetadata({
  title,
  description,
  path,
  locale,
  /** Skip the "| Code and Sorcery" suffix — used by the home page. */
  titleAbsolute = false,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  titleAbsolute?: boolean;
}): Metadata {
  const url = `${SITE_URL}${localizePath(path, locale)}`;
  // Drawn at build time by app/og.png and app/fr/og.png — see lib/ogImage.
  const image = {
    url: `${SITE_URL}${localizePath("/og.png", locale)}`,
    width: 1200,
    height: 630,
    alt: "Code and Sorcery",
  };
  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      title,
      description,
      url,
      siteName: "Code and Sorcery",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
