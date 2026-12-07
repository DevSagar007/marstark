import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { company } from "@/lib/site";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/ui/section-heading";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/contact", getDictionary(locale).contactPage.meta);
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.contactPage;

  return (
    <section className="py-14 md:py-20">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading as="h1" eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
          <ul className="mt-8 space-y-3">
            {dict.home.form.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3 text-ink">
                <span aria-hidden className="h-px w-5 bg-brass-deep" /> {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-line p-6 md:p-8">
            <h2 className="font-sans text-lg font-semibold">{page.direct.title}</h2>
            <p className="mt-2 text-stone">{page.direct.text}</p>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={company.phoneHref} className="flex items-center gap-3 hover:text-polder">
                  <Phone className="size-4 text-brass-deep" />
                  <span className="sr-only">{page.direct.phone}:</span> {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-polder">
                  <Mail className="size-4 text-brass-deep" />
                  <span className="sr-only">{page.direct.email}:</span> {company.email}
                </a>
              </li>
            </ul>
            <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-wider text-stone">{page.offices}</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {company.offices.map((office) => (
                <li key={office.city} className="flex gap-3">
                  <MapPin className="mt-1 size-4 shrink-0 text-brass-deep" />
                  <address className="not-italic leading-relaxed text-stone">
                    <span className="font-medium text-ink">{office.city}</span>
                    <br />
                    {office.street}
                    <br />
                    {office.postcode} {office.city}
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeadForm locale={locale} copy={dict.leadForm} idPrefix="contact" />
        </div>
      </div>
    </section>
  );
}
