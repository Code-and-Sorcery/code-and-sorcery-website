"use client";

import { usePathname } from "next/navigation";

import { LEGAL_DOCS, localizePath, type Locale } from "@/content/i18n";
import type { HeaderLabels } from "@/content/labels";
import { cn } from "@/lib/utils";

import { LocaleSwitch } from "./LocaleSwitch";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";
import { TransitionLink } from "./ViewTransitions";

export function SiteHeader({
  labels,
  locale,
  floating = false,
}: {
  /** Only what is rendered — see content/labels.ts for why. */
  labels: HeaderLabels;
  locale: Locale;
  /** Splash mode: sits over the shader without a background or border. */
  floating?: boolean;
}) {
  const pathname = usePathname() ?? "/";

  // Each entry lights up for its own route and everything under it. The
  // legal documents live under their app's prefix, so that section names
  // them one by one.
  const nav = [
    { route: "/apps", label: labels.apps, covers: ["/apps"] },
    { route: "/studio", label: labels.studio, covers: ["/studio"] },
    {
      route: "/legal",
      label: labels.legal,
      covers: ["/legal", ...LEGAL_DOCS.map((doc) => doc.path)],
    },
  ].map((item) => {
    const paths = item.covers.map((route) => localizePath(route, locale));
    return {
      href: localizePath(item.route, locale),
      label: item.label,
      active: paths.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`),
      ),
    };
  });

  return (
    /* site-header lifts it out of the page's route transition: it keeps its
       place while the page underneath fades and moves — see globals.css. */
    <header
      className={cn(
        "site-header z-50 w-full transition-colors duration-500 print:hidden",
        floating
          ? "absolute inset-x-0 top-0 border-b border-transparent"
          : "sticky top-0 border-b border-line bg-ink/80 backdrop-blur-xl",
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-8">
          {/* Named explicitly: below md the wordmark is hidden and the mark's
              alt is empty, which left the link with no name on phones. */}
          <TransitionLink
            href={localizePath("/", locale)}
            aria-label="Code and Sorcery"
            className="group inline-flex items-center gap-2.5"
          >
            <Logo className="h-7 w-7 opacity-90 transition-opacity group-hover:opacity-100" />
            {/* Held back to md: at sm the socials arrive and the wordmark would
                wrap onto two lines, stretching the header. Set like the
                studio's signature in the dice app (Lancé): Manrope semibold,
                in capitals spaced by 0.16em, beside the round mark. */}
            <span className="hidden whitespace-nowrap font-wordmark text-xs font-semibold uppercase tracking-[0.16em] md:inline">
              Code and Sorcery
            </span>
          </TransitionLink>

          <nav aria-label={labels.menu} className="min-w-0">
            {/* On the narrowest phones the row may still not fit beside the
                controls: it scrolls rather than slide under them. Padded so
                the focus ring is not clipped by the scroll box. */}
            <ul className="-mx-1.5 -my-1.5 flex items-center gap-0.5 overflow-x-auto px-1.5 py-1.5 [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden">
              {nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "inline-block whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] transition-colors sm:px-3 sm:text-sm",
                      item.active
                        ? "bg-active-panel text-interactive"
                        : "text-fg-dim hover:text-interactive",
                    )}
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 [--edge:205_55%_80%/0.24] [--edge-strong:var(--ember-bright)/0.65]">
          {/* Below sm there is no room beside the nav; the footer carries
              these links on small screens. */}
          <SocialLinks resumeLabel={labels.resume} className="hidden sm:flex" />
          <LocaleSwitch
            code={locale.toUpperCase()}
            language={labels.language}
            ariaLabel={labels.switchLanguage}
          />
          <ThemeToggle label={labels.theme} />
        </div>
      </div>
    </header>
  );
}
