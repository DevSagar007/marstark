import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { company } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMetadata(locale, "/privacy", getDictionary(locale).privacyPage.meta);
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const page = getDictionary(locale).privacyPage;

  return (
    <article className="container-site max-w-3xl py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl">{page.title}</h1>
      <p className="mt-4 text-sm text-stone">{page.updated}</p>
      <p className="mt-8 rounded-xl bg-sand px-5 py-4 text-sm text-ink">{page.note}</p>
      <div className="mt-10 space-y-10">
        {page.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl">{section.title}</h2>
            <p className="mt-3 leading-relaxed text-stone">{section.text}</p>
          </section>
        ))}
        <section id="cookies" className="scroll-mt-24">
          <h2 className="text-2xl">{page.cookies.title}</h2>
          <p className="mt-3 leading-relaxed text-stone">{page.cookies.text}</p>
        </section>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-sm text-stone">
        {company.legalName} · {company.registry} · {company.email}
      </p>
    </article>
  );
}
