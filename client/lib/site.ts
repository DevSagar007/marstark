// Explicit setting first, then the production domain Vercel provides, then local development.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Company details (fictional, test data). Shared by footer, contact page and structured data. */
export const company = {
  name: "Huurbaken",
  legalName: "Huurbaken GmbH",
  email: "contact@huurbaken.example",
  phone: "+31 30 200 41 00",
  phoneHref: "tel:+31302004100",
  offices: [
    { city: "Utrecht", street: "Catharijnesingel 48", postcode: "3511 GC", country: { nl: "Nederland", en: "Netherlands" } },
    { city: "Düsseldorf", street: "Kaistraße 18", postcode: "40221", country: { nl: "Duitsland", en: "Germany" } },
  ],
  registry: "HRB 000000 (Amtsgericht Düsseldorf)",
  // Placeholder profiles for the fictional company.
  socials: [
    { network: "LinkedIn", url: "https://www.linkedin.com/company/huurbaken" },
    { network: "Instagram", url: "https://www.instagram.com/huurbaken" },
    { network: "Facebook", url: "https://www.facebook.com/huurbaken" },
    { network: "X", url: "https://x.com/huurbaken" },
  ],
} as const;
