import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src={tone === "dark" ? "/brand/huurbaken-logo.svg" : "/brand/huurbaken-logo-light.svg"}
      alt="Huurbaken"
      width={299}
      height={64}
      priority
      unoptimized
      className={cn("h-8 w-auto", className)}
    />
  );
}
