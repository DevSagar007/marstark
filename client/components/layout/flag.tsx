"use client";

import { useId } from "react";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Small flag for each locale: the Netherlands for Dutch, the United Kingdom for English.
 * Inline SVG (not emoji), because Windows does not render flag emoji.
 */
export function Flag({ locale, className }: { locale: Locale; className?: string }) {
  // React ids contain characters such as ":" that break url(#…) references.
  const id = `flag${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const box = cn("inline-block h-[14px] w-5 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-ink/10", className);

  if (locale === "nl") {
    return (
      <svg viewBox="0 0 9 6" preserveAspectRatio="none" aria-hidden className={box}>
        <rect width="9" height="2" fill="#AE1C28" />
        <rect y="2" width="9" height="2" fill="#FFFFFF" />
        <rect y="4" width="9" height="2" fill="#21468B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden className={box}>
      <clipPath id={`${id}-t`}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="4" clipPath={`url(#${id}-t)`} />
      <path d="M30 0v30M0 15h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
