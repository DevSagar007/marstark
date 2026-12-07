"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "hb-cookie-notice";
const listeners = new Set<() => void>();

const store = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  isDismissed() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return true; // Storage blocked: do not nag on every page.
    }
  },
  dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    listeners.forEach((listener) => listener());
  },
};

/**
 * Notice about the site's only cookie (the language choice). Nothing to accept or
 * reject because there are no optional cookies, so a single "Got it" closes it.
 */
export function CookieNotice({ locale, copy }: { locale: Locale; copy: Dictionary["cookieNotice"] }) {
  // Server snapshot is "dismissed", so the notice only appears after hydration.
  const dismissed = useSyncExternalStore(store.subscribe, store.isDismissed, () => true);
  if (dismissed) return null;

  return (
    <section
      role="region"
      aria-labelledby="cookie-notice-title"
      className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-line bg-white p-5 shadow-[0_20px_48px_-16px_rgba(18,36,29,0.35)] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-linen text-brass-deep">
          <Cookie className="size-5" />
        </span>
        <div>
          <h2 id="cookie-notice-title" className="font-sans text-base font-semibold">
            {copy.title}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-stone">{copy.text}</p>
        </div>
      </div>
      <div className="mt-4 flex gap-2 sm:pl-12">
        <button
          type="button"
          onClick={store.dismiss}
          className="h-10 rounded-full bg-ink px-5 text-sm font-medium text-linen transition-colors hover:bg-polder"
        >
          {copy.accept}
        </button>
        <Link
          href={`${href(locale, "/privacy")}#cookies`}
          className="flex h-10 items-center rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-stone/50"
        >
          {copy.policy}
        </Link>
      </div>
    </section>
  );
}
