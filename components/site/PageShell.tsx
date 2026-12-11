import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { headerLabels } from "@/content/labels";

import { ArcaneBackdrop } from "./ArcaneBackdrop";
import { NewTabNote } from "./NewTab";
import { ScrollReset } from "./ScrollReset";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Chrome shared by every page except the splash screen. */
export function PageShell({
  dict,
  locale,
  children,
}: {
  dict: Dictionary;
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <div
      /* Stated even for English: GitHub Pages serves the English 404 under
         French paths too, where <html> says fr. */
      lang={locale}
      className="grain relative flex min-h-svh flex-col"
    >
      <ArcaneBackdrop />
      <ScrollReset />
      <NewTabNote label={dict.common.external} />

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-ink-raised focus:px-4 focus:py-2 focus:text-sm"
      >
        {dict.nav.skipToContent}
      </a>

      <SiteHeader labels={headerLabels(dict)} locale={locale} />

      {/* Clipped, not hidden: the glows behind the hero may bleed past the
          viewport's edge, but must not widen the page, and a clip keeps the
          sticky table of contents working. */}
      <main id="content" className="flex-1 overflow-x-clip">
        {children}
      </main>

      <SiteFooter dict={dict} locale={locale} />
    </div>
  );
}
