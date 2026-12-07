import type { Dictionary } from "@/dictionaries";
import { cn } from "@/lib/utils";

export function TrustBar({ trust }: { trust: Dictionary["home"]["trust"] }) {
  return (
    <section aria-label={trust.label} className="border-y border-line bg-sand/50">
      <dl className="container-site grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:py-12">
        {trust.items.map((item, i) => (
          <div key={item.label} className={cn("flex flex-col-reverse", i > 0 && "md:border-l md:border-line md:pl-8", i % 2 === 1 && "border-l border-line pl-6")}>
            <dt className="mt-1 text-sm leading-snug text-stone">{item.label}</dt>
            <dd className="font-display text-4xl text-ink md:text-5xl">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
