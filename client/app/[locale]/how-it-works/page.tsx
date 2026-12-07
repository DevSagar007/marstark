import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { ProcessSteps } from "@/components/sections/process-steps";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-it-works">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/how-it-works", getDictionary(locale).howItWorksPage.meta);
}

export default async function HowItWorksPage({ params }: PageProps<"/[locale]/how-it-works">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.howItWorksPage;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <section className="py-16 md:py-24">
        <div className="container-site">
          <ProcessSteps steps={dict.process.steps} layout="list" />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-ink p-8 text-linen md:p-10">
            <h2 className="text-3xl text-linen">{page.costs.title}</h2>
            <p className="mt-3 text-linen/70">{page.costs.lead}</p>
            <ul className="mt-6 space-y-3">
              {page.costs.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brass" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-linen/15 pt-5 text-sm text-linen/60">{page.costs.note}</p>
          </div>

          <div className="rounded-2xl border border-line p-8 md:p-10">
            <h2 className="text-3xl">{page.timeline.title}</h2>
            <ol className="mt-8 space-y-0">
              {page.timeline.items.map((item, i) => (
                <li key={item.when} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < page.timeline.items.length - 1 && (
                    <span aria-hidden className="absolute left-[7px] top-5 bottom-0 w-px bg-line" />
                  )}
                  <span aria-hidden className="relative mt-1.5 size-[15px] shrink-0 rounded-full border-2 border-brass-deep bg-linen" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-brass-deep">{item.when}</p>
                    <p className="mt-1 text-lg">{item.what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
