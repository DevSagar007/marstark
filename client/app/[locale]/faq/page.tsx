import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList, faqJsonLd } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/faq", getDictionary(locale).faqPage.meta);
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.faqPage;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />
      <section className="py-16 md:py-24">
        <div className="container-site max-w-4xl">
          <FaqList items={dict.faq} />
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(dict.faq)) }} />
    </>
  );
}
