import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { TrustBar } from "@/components/sections/trust-bar";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/about", getDictionary(locale).aboutPage.meta);
}

const initials = (name: string) => name.split(" ").map((part) => part[0]).filter((c) => c === c.toUpperCase()).slice(0, 2).join("");

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.aboutPage;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <section className="py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
            <Image
              src={`${images.brickHouses}?auto=format&fit=crop&w=1000&q=80`}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-stone lg:col-span-7 lg:pt-6">
            {page.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <h2 className="pt-8 text-3xl text-ink">{page.principles.title}</h2>
            <ul className="space-y-6">
              {page.principles.items.map((item) => (
                <li key={item.title} className="border-l-2 border-brass pl-5">
                  <h3 className="font-sans text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-base">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TrustBar trust={dict.home.trust} />

      <section className="py-20 md:py-28">
        <div className="container-site">
          <h2 className="text-3xl md:text-4xl">{page.team.title}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {page.team.members.map((member) => (
              <li key={member.name} className="flex items-center gap-4 rounded-2xl border border-line p-6">
                <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-polder font-display text-xl text-linen">
                  {initials(member.name)}
                </span>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-stone">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
