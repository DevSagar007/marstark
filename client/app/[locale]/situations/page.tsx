import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export async function generateMetadata({ params }: PageProps<"/[locale]/situations">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/situations", getDictionary(locale).situationsPage.meta);
}

export default async function SituationsPage({ params }: PageProps<"/[locale]/situations">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.situationsPage;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <section className="py-16 md:py-24">
        <ul className="container-site grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {page.items.map((item, i) => (
            <li key={item.title} className="bg-linen p-8 md:p-10">
              <span className="font-display text-brass-deep">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-4 text-2xl md:text-[1.75rem]">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-stone">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={`${images.apartmentBlock}?auto=format&fit=crop&w=1200&q=80`}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">{page.types.title}</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {page.types.items.map((item) => (
                <li key={item} className="py-4 text-lg">{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-stone">{page.types.area}</p>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
