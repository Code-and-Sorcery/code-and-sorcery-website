"use client";

import { useEffect, useState, type MouseEvent } from "react";

import type { LegalSection } from "@/content/dictionaries";
import { cn } from "@/lib/utils";

/**
 * Glide to a section without putting scroll-behavior on <html>, which would
 * turn the router's own scroll reset into an animation and break page-to-page
 * navigation. scroll-mt on the sections keeps them clear of the sticky header.
 */
function goTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  });
  // The default jump would have moved the keyboard there too; without it the
  // next Tab would land back in the contents rather than in the section.
  target.focus({ preventScroll: true });
  // replace, not push: a table of contents should not bury the previous page
  // under a dozen history entries.
  history.replaceState(null, "", `#${id}`);
}

const number = (index: number) => String(index + 1).padStart(2, "0");

export function LegalToc({
  sections,
  title,
}: {
  sections: LegalSection[];
  title: string;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null);
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      {/* Below lg there is no room for a column: the contents fold into a
          disclosure above the text, closed so the document still opens on
          its first section. */}
      <details className="surface group rounded-lg lg:hidden print:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
          <span className="eyebrow">{title}</span>
          <span
            aria-hidden="true"
            className="font-mono text-sm text-fg-faint transition-transform duration-300 group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <nav aria-label={title} className="border-t border-line px-5 py-3">
          <ol className="space-y-0.5">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => {
                    // Folded first: closing it once the glide has been aimed
                    // would pull the page up by the list's height, and the
                    // section with it.
                    const details = event.currentTarget.closest("details");
                    if (details) details.open = false;
                    goTo(event, section.id);
                  }}
                  className="flex gap-2.5 py-1.5 text-sm leading-snug text-fg-dim transition-colors hover:text-interactive"
                >
                  <span className="mt-0.5 font-mono text-[10px] tabular-nums text-fg-faint">
                    {number(index)}
                  </span>
                  <span>{section.heading}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      <nav
        aria-label={title}
        className="hidden print:!hidden lg:sticky lg:top-28 lg:flex lg:max-h-[calc(100dvh-9rem)] lg:flex-col lg:self-start"
      >
        <h2 className="eyebrow mb-4 shrink-0">{title}</h2>
        <ol
          tabIndex={0}
          aria-label={title}
          className="min-h-0 space-y-0.5 overflow-y-auto overscroll-contain border-l border-line py-1 pl-1 pr-2 [scrollbar-gutter:stable]"
        >
          {sections.map((section, index) => {
            const current = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => goTo(event, section.id)}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "-ml-px flex gap-2.5 border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors",
                    current
                      ? "border-[hsl(var(--card-glow))] text-interactive"
                      : "border-transparent text-fg-faint hover:border-interactive-border hover:text-fg-dim",
                  )}
                >
                  <span className="font-mono text-[10px] tabular-nums">
                    {number(index)}
                  </span>
                  <span>{section.heading}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
