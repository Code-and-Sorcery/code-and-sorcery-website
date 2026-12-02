/**
 * Lancé's own line icons, copied from the app (dice-app,
 * src/design-system/generated/icons.ts and tableIcons.ts): the page shows the
 * marks a player meets on the tray, drawn like the rest of the site's icons.
 */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const paths = {
  d20: <path d="m12 2 9 6v9l-9 5-9-5V8zM12 2 7 15h10L12 2ZM3 8l4 7-4 2m18-9-4 7 4 2M7 15l5 7 5-7" />,
  sliders: <path d="M5 3v6m0 4v8M12 3v12m0 4v2m7-18v3m0 4v11M2 9h6m1 6h6m1-9h6" />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="3" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </>
  ),
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />,
  history: <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2" />,
  dice: <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" />,
  bag: <path d="m8 3 1 5-5 8c-2 5 18 5 16 0l-5-8 1-5ZM9 8h6M10 15h4" />,
  sparkles: <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v4m-2-2h4" />,
  moon: <path d="M21 12A9 9 0 1 1 12 3a7 7 0 0 0 9 9Z" />,
  eye: (
    <>
      <path d="M2 12c5-9 15-9 20 0-5 9-15 9-20 0Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M3 20.5c0-3.6 2.7-6.5 6-6.5s6 2.9 6 6.5M15.5 3a4 4 0 0 1 0 8M18 14.3c1.8.9 3 3.4 3 6.2" />
    </>
  ),
  collection: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
};

export type LanceGlyphName = keyof typeof paths;

export function LanceGlyph({
  name,
  className = "h-[1.125rem] w-[1.125rem]",
}: {
  name: LanceGlyphName;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
