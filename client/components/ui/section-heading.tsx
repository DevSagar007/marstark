import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", tone = "dark", as: Tag = "h2", className }: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-4", tone === "light" && "text-brass")}>{eyebrow}</p>}
      <Tag
        className={cn(
          Tag === "h1" ? "text-[2.5rem] leading-[1.08] md:text-6xl" : "text-[2rem] leading-[1.12] md:text-[2.75rem]",
          tone === "light" && "text-linen",
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-5 text-lg leading-relaxed", tone === "light" ? "text-linen/75" : "text-stone")}>{lead}</p>
      )}
    </div>
  );
}
