import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Huurbaken",
    short_name: "Huurbaken",
    start_url: "/",
    display: "browser",
    background_color: "#f5f1ea",
    theme_color: "#12241d",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/brand/huurbaken-mark-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
