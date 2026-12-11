const NOTE_ID = "new-tab-note";

/**
 * What every link that leaves in a new tab carries: the target, a rel that
 * keeps the new page from reaching back into this one, and a description
 * that tells a screen reader the tab will change — read from the one hidden
 * NewTabNote on the page, so the links need no translated text of their own.
 */
export const newTab = {
  target: "_blank",
  rel: "noreferrer noopener",
  "aria-describedby": NOTE_ID,
} as const;

/** Rendered once per page, by PageShell and the entrance. */
export function NewTabNote({ label }: { label: string }) {
  return (
    <span id={NOTE_ID} hidden>
      {label}
    </span>
  );
}
