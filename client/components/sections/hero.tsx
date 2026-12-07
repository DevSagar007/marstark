import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { images } from "@/lib/images";
import { ButtonLink } from "@/components/ui/button";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hero = dict.home.hero;
  return (
    <section className="relative overflow-hidden">
      <div className="container-site grid items-center gap-12 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-16 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-5">{hero.eyebrow}</p>
          <h1 className="text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem]">{hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone md:text-xl">{hero.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#offer" size="lg">
              {hero.primary} <ArrowRight />
            </ButtonLink>
            <ButtonLink href={href(locale, "/how-it-works")} variant="outline" size="lg">
              {hero.secondary}
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-3 text-[0.95rem] text-ink sm:grid-cols-3 sm:gap-5">
            {hero.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-brass-deep" strokeWidth={2.5} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={`${images.hero}?auto=format&fit=crop&w=1400&q=80`}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-line bg-linen p-5 shadow-[0_20px_40px_-24px_rgba(18,36,29,0.45)] sm:left-auto sm:right-6 sm:w-72">
            <p className="text-sm text-stone">{dict.home.trust.items[1].label}</p>
            <p className="mt-1 font-display text-4xl">{dict.home.trust.items[1].value}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
