import { Plus } from "lucide-react";
import type { Dictionary } from "@/dictionaries";

/** Native <details> accordion: works without JavaScript and is accessible by default. */
export function FaqList({ items }: { items: Dictionary["faq"] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium text-ink marker:hidden [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="size-5 shrink-0 text-stone transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-stone">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: Dictionary["faq"]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
