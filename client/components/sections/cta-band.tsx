import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="bg-polder text-linen">
      <div className="container-site flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="max-w-xl">
          <h2 className="text-3xl text-linen md:text-4xl">{dict.home.form.title}</h2>
          <p className="mt-3 text-linen/70">{dict.contactPage.direct.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={href(locale, "/contact")} variant="accent" size="lg">
            {dict.nav.cta} <ArrowRight />
          </ButtonLink>
          <ButtonLink href={company.phoneHref} variant="light" size="lg">
            {company.phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
