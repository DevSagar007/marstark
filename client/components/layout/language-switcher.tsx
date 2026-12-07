"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Flag } from "./flag";

/**
 * Dropdown language menu. Each option keeps the visitor on the same page
 * by swapping only the locale segment of the path.
 */
export function LanguageSwitcher({ current, label, compact = false }: { current: Locale; label: string; compact?: boolean }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(nl|en)(?=\/|$)/, "");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${label}: ${localeNames[current]}`}
        className="flex h-10 items-center gap-2 rounded-lg border border-line bg-white/60 px-3 text-sm font-medium text-ink transition-colors hover:border-stone/40 hover:bg-white"
      >
        <Flag locale={current} />
        {compact ? current.toUpperCase() : localeNames[current]}
        <ChevronDown className={cn("size-4 text-stone transition-transform duration-200", open && "rotate-180")} />
      </button>

      <ul
        id={menuId}
        role="menu"
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 min-w-40 rounded-xl border border-line bg-white p-1.5 shadow-[0_12px_32px_-12px_rgba(18,36,29,0.3)]"
      >
        {locales.map((locale) => (
          <li key={locale} role="none">
            <Link
              role="menuitem"
              href={`/${locale}${rest}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
                setOpen(false);
              }}
              className={cn(
                "flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-linen",
                locale === current ? "font-medium text-ink" : "text-stone hover:text-ink",
              )}
            >
              <span className="flex items-center gap-2.5">
                <Flag locale={locale} />
                {localeNames[locale]}
              </span>
              {locale === current && <Check className="size-4 text-brass-deep" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
