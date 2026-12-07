import type { ImageLoaderProps } from "next/image";

/**
 * Resizes Unsplash photos on Unsplash's own CDN instead of `/_next/image`.
 * The Vercel services setup does not serve the built-in optimizer, so every
 * optimized URL returned 404. Local files (logo, icons) are served as they are.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", url.searchParams.get("fit") ?? "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
}
