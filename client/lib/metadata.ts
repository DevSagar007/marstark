import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";
import { SITE_URL } from "./site";

/** Per-page metadata with canonical URL and hreflang alternates for both languages. */
export function pageMetadata(locale: Locale, path: string, meta: { title: string; description: string }): Metadata {
  const suffix = path === "/" ? "" : path;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${suffix}`])), "x-default": `/nl${suffix}` },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}/${locale}${suffix}`,
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      siteName: "Huurbaken",
      type: "website",
      images: [{ url: "/brand/huurbaken-mark-512.png", width: 512, height: 512, alt: "Huurbaken" }],
    },
  };
}
