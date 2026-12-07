"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Swaps the locale segment of the current path, keeping the visitor on the same page. */
export function LanguageSwitcher({ current, label, tone = "dark" }: { current: Locale; label: string; tone?: "dark" | "light" }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(nl|en)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm font-medium">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className={tone === "light" ? "text-linen/30" : "text-ink/25"}>/</span>}
          <Link
            href={`/${locale}${rest}`}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={cn(
              "rounded px-1.5 py-1 uppercase transition-colors",
              locale === current
                ? tone === "light" ? "text-linen" : "text-ink"
                : tone === "light" ? "text-linen/55 hover:text-linen" : "text-stone hover:text-ink",
            )}
          >
            {locale}
          </Link>
        </span>
      ))}
    </nav>
  );
}
