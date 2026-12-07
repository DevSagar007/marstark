import Image from "next/image";
import type { Dictionary } from "@/dictionaries";
import type { Acquisition } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { imageFor } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";

export function Acquisitions({ items, locale, dict }: { items: Acquisition[]; locale: Locale; dict: Dictionary }) {
  if (items.length === 0) return null;
  const copy = dict.home.acquisitions;
  const types = dict.leadForm.options.propertyType as Record<string, string>;
  const month = new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-GB", { month: "long", year: "numeric" });

  return (
    <section className="py-20 md:py-28">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="group overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={`${imageFor(item.image)}?auto=format&fit=crop&w=800&q=75`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-linen/95 px-3 py-1 text-xs font-medium text-ink">
                  {month.format(new Date(item.closedAt))}
                </span>
              </div>
              <div className="p-6">
                <p className="text-sm text-stone">{types[item.propertyType] ?? item.propertyType}</p>
                <h3 className="mt-1 text-2xl">
                  {item.city} <span className="font-sans text-sm font-medium text-stone">{item.region}</span>
                </h3>
                <dl className="mt-5 flex justify-between border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="sr-only">Units</dt>
                    <dd className="font-medium">{copy.units(item.units)}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Duration</dt>
                    <dd className="text-stone">{copy.days(item.daysToClose)}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
