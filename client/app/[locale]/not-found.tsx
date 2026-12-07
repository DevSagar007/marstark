"use client";

import { usePathname } from "next/navigation";
import en from "@/dictionaries/en";
import nl from "@/dictionaries/nl";
import { href } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/button";

// not-found receives no params; reading the path on the client keeps every page static.
export default function NotFound() {
  const locale = usePathname().startsWith("/en") ? "en" : "nl";
  const copy = (locale === "en" ? en : nl).notFound;

  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl md:text-6xl">{copy.title}</h1>
      <p className="mt-4 max-w-md text-lg text-stone">{copy.text}</p>
      <ButtonLink href={href(locale)} className="mt-8">
        {copy.back}
      </ButtonLink>
    </section>
  );
}
