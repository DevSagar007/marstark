"use client";

import { useParams } from "next/navigation";
import en from "@/dictionaries/en";
import nl from "@/dictionaries/nl";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale } = useParams<{ locale: string }>();
  const copy = (locale === "en" ? en : nl).error;
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <h1 className="text-5xl">{copy.title}</h1>
      <p className="mt-4 max-w-md text-lg text-stone">{copy.text}</p>
      <Button onClick={reset} className="mt-8">
        {copy.retry}
      </Button>
    </section>
  );
}
