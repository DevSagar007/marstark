import type { Dictionary } from "@/dictionaries";

export function navItems(nav: Dictionary["nav"]) {
  return [
    { path: "/how-it-works", label: nav.howItWorks },
    { path: "/situations", label: nav.situations },
    { path: "/about", label: nav.about },
    { path: "/faq", label: nav.faq },
  ];
}
