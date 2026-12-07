import type { Dictionary } from "@/dictionaries";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials({ copy }: { copy: Dictionary["home"]["testimonials"] }) {
  return (
    <section className="border-t border-line bg-sand/40 py-20 md:py-28">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {copy.items.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-2xl bg-linen p-8">
                <span aria-hidden className="font-display text-6xl leading-none text-brass">“</span>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-ink">{item.quote}</blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-stone">{item.detail}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
