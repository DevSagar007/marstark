import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "./en";
import en from "./en";
import nl from "./nl";

const dictionaries: Record<Locale, Dictionary> = { en, nl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
