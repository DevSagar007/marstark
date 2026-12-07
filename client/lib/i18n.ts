export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Builds a locale-prefixed path: href("en", "/faq") -> "/en/faq". */
export function href(locale: Locale, path = "/") {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Each language is shown in its own language in the switcher (endonyms), so these are not translated. */
export const localeNames: Record<Locale, string> = { nl: "Nederlands", en: "English" };
