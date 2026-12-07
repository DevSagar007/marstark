import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { getRecentAcquisitions } from "@/lib/api";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { Acquisitions } from "@/components/sections/acquisitions";
import { FaqList } from "@/components/sections/faq-list";
import { Hero } from "@/components/sections/hero";
import { LeadSection } from "@/components/sections/lead-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyUs } from "@/components/sections/why-us";
import { SectionHeading } from "@/components/ui/section-heading";

// Recent purchases come from the API at runtime; refresh the static page every minute.
export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { meta } = getDictionary(locale);
  return { ...pageMetadata(locale, "/", meta), title: { absolute: meta.title } };
}

function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link href={to} className="group inline-flex items-center gap-2 font-medium text-ink underline-offset-4 hover:underline">
      {children} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const acquisitions = await getRecentAcquisitions(6);
  const { home } = dict;

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <TrustBar trust={home.trust} />

      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={home.process.eyebrow} title={home.process.title} lead={home.process.lead} />
            <MoreLink to={href(locale, "/how-it-works")}>{home.process.cta}</MoreLink>
          </div>
          <div className="mt-14">
            <ProcessSteps steps={dict.process.steps} />
          </div>
        </div>
      </section>

      <WhyUs why={home.why} />

      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={home.situations.eyebrow} title={home.situations.title} />
            <MoreLink to={href(locale, "/situations")}>{home.situations.cta}</MoreLink>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {dict.situationsPage.items.slice(0, 3).map((item, i) => (
              <li key={item.title} className="rounded-2xl border border-line p-8">
                <span className="font-display text-brass-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Acquisitions items={acquisitions} locale={locale} dict={dict} />
      <Testimonials copy={home.testimonials} />

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={home.faq.eyebrow} title={home.faq.title} />
            <div className="mt-8">
              <MoreLink to={href(locale, "/faq")}>{home.faq.cta}</MoreLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={dict.faq.slice(0, 5)} />
          </div>
        </div>
      </section>

      <LeadSection locale={locale} dict={dict} />
    </>
  );
}
