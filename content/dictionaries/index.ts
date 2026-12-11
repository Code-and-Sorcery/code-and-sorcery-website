import { tightenEverywhere } from "@/lib/typography";

import type { Locale } from "../i18n";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";

/**
 * French is typeset once, here, rather than wherever a string is rendered:
 * only the copy that went through RichText used to get its non-breaking
 * spaces, and a heading or a card could still break before its "?" or ":".
 */
const dictionaries: Record<Locale, Dictionary> = {
  en,
  fr: tightenEverywhere(fr),
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
export type {
  Block,
  LegalDocument,
  LegalIndexEntry,
  LegalIndexGroup,
  LegalSection,
} from "./types";
