import { Check, Phone } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/ui/section-heading";

export function LeadSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.form;
  return (
    <section id="offer" className="scroll-mt-20 bg-sand/60 py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
          <ul className="mt-8 space-y-3">
            {copy.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-polder text-linen">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <a href={company.phoneHref} className="mt-10 inline-flex items-center gap-3 text-stone hover:text-ink">
            <span className="grid size-10 place-items-center rounded-full border border-line">
              <Phone className="size-4" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wider">{dict.contactPage.direct.phone}</span>
              <span className="font-medium text-ink">{company.phone}</span>
            </span>
          </a>
        </div>
        <div className="lg:col-span-7">
          <LeadForm locale={locale} copy={dict.leadForm} />
        </div>
      </div>
    </section>
  );
}
