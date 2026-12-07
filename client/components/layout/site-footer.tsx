import Link from "next/link";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { LanguageSwitcher } from "./language-switcher";
import { navItems } from "./nav-items";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav } = dict;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-linen">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-xs leading-relaxed text-linen/65">{footer.tagline}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-semibold tracking-wide text-linen/50">{footer.company}</h2>
          <ul className="mt-4 space-y-3">
            {navItems(nav).map((item) => (
              <li key={item.path}>
                <Link href={href(locale, item.path)} className="text-linen/85 hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-wide text-linen/50">{footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-linen/85">
            <li><a href={company.phoneHref} className="hover:text-brass">{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`} className="hover:text-brass">{company.email}</a></li>
            <li><Link href={href(locale, "/contact")} className="hover:text-brass">{nav.cta}</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-wide text-linen/50">{dict.contactPage.offices}</h2>
          <ul className="mt-4 space-y-4 text-linen/85">
            {company.offices.map((office) => (
              <li key={office.city}>
                <address className="not-italic leading-relaxed">
                  {office.street}
                  <br />
                  {office.postcode} {office.city}, {office.country[locale]}
                </address>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-linen/10">
        <div className="container-site flex flex-col gap-4 py-6 text-sm text-linen/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName}. {footer.rights}{" "}
            <Link href={href(locale, "/privacy")} className="underline-offset-4 hover:text-linen hover:underline">
              {footer.privacy}
            </Link>
          </p>
          <LanguageSwitcher current={locale} label={nav.language} tone="light" />
        </div>
        <p className="container-site pb-6 text-xs text-linen/40">{footer.demo}</p>
      </div>
    </footer>
  );
}
