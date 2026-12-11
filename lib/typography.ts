/**
 * French typography: no colon, semicolon, question or exclamation mark left
 * hanging at the start of a line, and guillemets kept against their content.
 * Harmless for English, which never puts a space before those marks.
 */
export function tightenPunctuation(text: string): string {
  return text.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}

/** The same, through every string of a nested structure, shape untouched. */
export function tightenEverywhere<T>(value: T): T {
  if (typeof value === "string") return tightenPunctuation(value) as T;
  if (Array.isArray(value)) return value.map(tightenEverywhere) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, tightenEverywhere(entry)]),
    ) as T;
  }
  return value;
}
