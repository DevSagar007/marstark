import Image from "next/image";
import type { Dictionary } from "@/dictionaries";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyUs({ why }: { why: Dictionary["home"]["why"] }) {
  return (
    <section className="bg-ink py-20 text-linen md:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={why.eyebrow} title={why.title} lead={why.lead} tone="light" />
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={`${images.keys}?auto=format&fit=crop&w=1000&q=80`}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="grid gap-px self-center overflow-hidden rounded-2xl bg-linen/10 sm:grid-cols-2 lg:col-span-7">
          {why.items.map((item) => (
            <li key={item.title} className="bg-ink p-7 md:p-9">
              <span aria-hidden className="block h-px w-10 bg-brass" />
              <h3 className="mt-6 text-2xl text-linen">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-linen/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
