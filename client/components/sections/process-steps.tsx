import type { Dictionary } from "@/dictionaries";
import { cn } from "@/lib/utils";

export function ProcessSteps({ steps, layout = "grid" }: { steps: Dictionary["process"]["steps"]; layout?: "grid" | "list" }) {
  return (
    <ol className={cn(layout === "grid" ? "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" : "space-y-0 divide-y divide-line border-y border-line")}>
      {steps.map((step, i) => (
        <li key={step.title} className={cn(layout === "grid" ? "border-t border-ink/15 pt-6" : "grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10")}>
          <span className={cn("font-display text-brass-deep", layout === "grid" ? "text-lg" : "text-5xl md:col-span-2")}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={layout === "list" ? "md:col-span-10" : ""}>
            <h3 className={cn(layout === "grid" ? "mt-3 text-2xl" : "text-2xl md:text-3xl")}>{step.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-stone">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
