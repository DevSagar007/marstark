"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { LanguageSwitcher } from "./language-switcher";
import { navItems } from "./nav-items";

export function SiteHeader({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = navItems(nav);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scroll and listen for Escape while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string) => pathname === href(locale, path);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        // backdrop-blur creates a containing block for fixed children, so drop it while the menu is open.
        open ? "border-line bg-linen" : scrolled ? "border-line bg-linen/95 backdrop-blur" : "border-transparent bg-linen",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-linen">
        {nav.skip}
      </a>
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Link href={href(locale)} aria-label="Huurbaken — home" className="shrink-0">
          <Logo className="h-7 md:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {items.map((item) => (
              <li key={item.path}>
                <Link
                  href={href(locale, item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "relative py-2 transition-colors hover:text-ink",
                    isActive(item.path) ? "text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brass-deep" : "text-stone",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher current={locale} label={nav.language} />
          <ButtonLink href={href(locale, "/contact")}>{nav.cta}</ButtonLink>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher current={locale} label={nav.language} compact />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink hover:bg-ink/5"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-line bg-linen lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col py-8">
          <ul className="divide-y divide-line border-y border-line">
            {[{ path: "/", label: nav.home }, ...items, { path: "/contact", label: nav.contact }].map((item) => (
              <li key={item.path}>
                <Link
                  href={href(locale, item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-2xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-10">
            <ButtonLink href={href(locale, "/contact")} size="lg" className="w-full">
              {nav.cta}
            </ButtonLink>
            <a href={company.phoneHref} className="flex h-12 items-center justify-center gap-2 text-stone">
              <Phone className="size-4" /> {company.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
