import { SectionHeading } from "@/components/ui/section-heading";

/** Intro block at the top of inner pages. */
export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="border-b border-line">
      <div className="container-site py-16 md:py-24">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} lead={lead} className="max-w-3xl" />
      </div>
    </section>
  );
}
