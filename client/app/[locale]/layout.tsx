import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { getDictionary } from "@/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { company, SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Toaster } from "@/components/ui/toast";
import "../globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", weight: ["400", "500", "600"] });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#12241d" };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: "%s | Huurbaken" },
    description: meta.description,
    applicationName: "Huurbaken",
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const organization = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/huurbaken-mark-512.png`,
    email: company.email,
    telephone: company.phone,
    address: company.offices.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.street,
      postalCode: o.postcode,
      addressLocality: o.city,
      addressCountry: o.city === "Utrecht" ? "NL" : "DE",
    })),
  };

  return (
    <html lang={locale} className={`${newsreader.variable} ${instrument.variable}`}>
      <body>
        <SiteHeader locale={locale} nav={dict.nav} />
        <main id="main">{children}</main>
        <SiteFooter locale={locale} dict={dict} />
        <CookieNotice locale={locale} copy={dict.cookieNotice} />
        <Toaster closeLabel={dict.toast.close} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
