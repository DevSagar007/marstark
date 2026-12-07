import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/** Picks the visitor's locale: saved choice first, then the browser language, then Dutch. */
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  const accepted = (request.headers.get("accept-language") || "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  return (accepted.find(({ lang }) => isLocale(lang))?.lang as Locale) ?? defaultLocale;
}

/** Redirects any path without a locale prefix (e.g. "/" or "/faq") to the visitor's locale. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Files (icons, images, manifest …) and locale-prefixed paths pass through untouched.
  if (/\.[a-z0-9]+$/i.test(pathname) || isLocale(pathname.split("/")[1] ?? "")) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals; other files are filtered inside the function.
  matcher: ["/((?!api|_next/static|_next/image).*)"],
};
