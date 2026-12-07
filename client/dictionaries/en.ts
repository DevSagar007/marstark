/**
 * English copy. This file defines the shape of every dictionary:
 * nl.ts must match it exactly (see `Dictionary` below).
 */
const en = {
  meta: {
    title: "Huurbaken — We buy rented homes and buildings",
    description:
      "Sell your rented home or apartment building directly to Huurbaken. Your tenants stay, you get a firm offer within 5 working days and no agent fees.",
  },
  nav: {
    home: "Home",
    howItWorks: "How it works",
    situations: "Who we help",
    about: "About us",
    faq: "FAQ",
    contact: "Contact",
    cta: "Get an offer",
    menu: "Menu",
    close: "Close menu",
    skip: "Skip to content",
    language: "Language",
  },
  home: {
    hero: {
      eyebrow: "Direct buyer of rented property",
      title: "Sell your rented property. Your tenants stay.",
      lead: "Huurbaken buys tenanted homes and apartment buildings directly from owners in the Netherlands and Germany. No viewings with strangers, no agent fees and a firm offer within five working days.",
      primary: "Request a free offer",
      secondary: "How it works",
      points: ["Tenancies remain unchanged", "No agent or notary costs for you", "Transfer on the date you choose"],
      imageAlt: "Gabled canal houses along the water",
    },
    trust: {
      label: "Huurbaken in numbers",
      items: [
        { value: "1,240+", label: "rental units bought since 2014" },
        { value: "5 days", label: "to a written, firm offer" },
        { value: "€0", label: "agent fees for the seller" },
        { value: "9.1", label: "average rating from sellers" },
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "From first call to transfer in four steps",
      lead: "One contact person handles your sale from start to finish. You always know what happens next.",
      cta: "See the full process",
    },
    situations: {
      eyebrow: "Who we help",
      title: "Owners we usually buy from",
      cta: "All situations",
    },
    why: {
      eyebrow: "Why owners choose us",
      title: "Selling a tenanted property is different. We are built for it.",
      lead: "Most buyers want an empty home. We buy with the tenants in place, so you do not have to end leases or wait for them to expire.",
      items: [
        {
          title: "Tenants are protected",
          text: "We take over every lease as it is. Rents, contracts and deposits stay the same, and we inform tenants together with you.",
        },
        {
          title: "Certainty over price",
          text: "Our offer is firm and not subject to financing. What you sign is what you receive at the notary.",
        },
        {
          title: "We do the paperwork",
          text: "Energy labels, rent checks, the notary and tenant letters. Our team prepares it and you review it.",
        },
        {
          title: "Your timing",
          text: "Transfer within four weeks or in six months: you pick the date that works for your tax year or plans.",
        },
      ],
    },
    acquisitions: {
      eyebrow: "Recent purchases",
      title: "Properties we bought recently",
      lead: "A selection of completed purchases. Addresses are left out to protect the tenants.",
      units: (n: number) => (n === 1 ? "1 rental unit" : `${n} rental units`),
      days: (n: number) => `Completed in ${n} days`,
    },
    testimonials: {
      eyebrow: "Sellers about Huurbaken",
      title: "What owners say after the sale",
      items: [
        {
          quote:
            "I inherited a building with six tenants and had no idea where to start. Huurbaken explained every step and the tenants barely noticed the change of owner.",
          name: "Marieke J.",
          detail: "Sold 6 apartments in Utrecht",
        },
        {
          quote:
            "Two agents told me to wait until the flats were empty. Huurbaken made an offer with the tenants in place and we were at the notary seven weeks later.",
          name: "Klaus W.",
          detail: "Sold a mixed-use building in Düsseldorf",
        },
        {
          quote:
            "Clear offer, no haggling afterwards. The amount in the offer letter was the amount on the notary statement.",
          name: "Ahmed B.",
          detail: "Sold a rented house in Haarlem",
        },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "Frequently asked questions",
      cta: "All questions",
    },
    form: {
      eyebrow: "Free, no obligation",
      title: "Find out what we would offer for your property",
      lead: "Tell us about the property. An acquisition manager calls you within one working day to discuss the next steps.",
      bullets: ["Answer within 1 working day", "Valuation on site, free of charge", "You are never obliged to sell"],
    },
  },
  process: {
    steps: [
      {
        title: "Tell us about your property",
        text: "Fill in the form or call us. We ask for the address, the number of units and the current tenancies.",
      },
      {
        title: "Valuation and visit",
        text: "We review rents and contracts and visit the property with you. We never need to enter tenants' homes without their consent.",
      },
      {
        title: "Firm written offer",
        text: "Within five working days of the visit you receive a written offer, valid for 14 days and not subject to financing.",
      },
      {
        title: "Notary and transfer",
        text: "We arrange the notary of your choice, pay the costs and inform the tenants together with you. The money is in your account on the day of transfer.",
      },
    ],
  },
  howItWorksPage: {
    meta: {
      title: "How it works",
      description: "From first call to transfer at the notary: how Huurbaken buys tenanted property in four steps.",
    },
    eyebrow: "How it works",
    title: "A clear sale, in four steps",
    lead: "Selling to Huurbaken takes on average six weeks from the first call to the transfer. This is what happens in each step.",
    costs: {
      title: "What it costs you",
      lead: "Selling to Huurbaken is free of charge. We pay:",
      items: ["Valuation and building inspection", "Notary and transfer deed", "Land registry costs", "Legal review of the leases"],
      note: "You only pay off any existing mortgage from the sale proceeds.",
    },
    timeline: {
      title: "Typical timeline",
      items: [
        { when: "Day 1", what: "Introductory call" },
        { when: "Week 1", what: "Visit and document check" },
        { when: "Week 2", what: "Written, firm offer" },
        { when: "Week 4–8", what: "Transfer at the notary" },
      ],
    },
  },
  situationsPage: {
    meta: {
      title: "Who we help",
      description: "Inherited property, retiring landlords, portfolios and buildings with sitting tenants: situations where Huurbaken buys.",
    },
    eyebrow: "Who we help",
    title: "Every sale has a reason. We know most of them.",
    lead: "We buy single rented homes as well as full buildings and portfolios. These are the situations we see most often.",
    items: [
      {
        title: "Inherited property",
        text: "You inherited a rented home or building and do not want to become a landlord. We buy quickly and sort the paperwork with all heirs.",
      },
      {
        title: "Retiring landlord",
        text: "You have rented out for years and want to stop. We buy your whole portfolio at once, so you do not have to sell unit by unit.",
      },
      {
        title: "Tenants who will not leave",
        text: "A protected tenancy makes a regular sale hard. For us that is normal: we buy with every lease in place.",
      },
      {
        title: "Maintenance backlog",
        text: "Roof, frames or installations need work. We include it in the price and you do not have to renovate first.",
      },
      {
        title: "New rules and taxes",
        text: "Rent regulation, energy label requirements and higher taxes make letting less attractive. We take over those obligations.",
      },
      {
        title: "Splitting a co-ownership",
        text: "Partners or family members want to part ways. One buyer and one firm price make that easier for everyone.",
      },
    ],
    types: {
      title: "What we buy",
      items: [
        "Single-family homes",
        "Apartments and flats",
        "Apartment buildings",
        "Mixed-use buildings with shops below",
        "Portfolios of 2 to 200 units",
      ],
      area: "In the Netherlands and North Rhine-Westphalia (Germany).",
    },
  },
  aboutPage: {
    meta: {
      title: "About us",
      description: "Huurbaken is a long-term owner of rental housing in the Netherlands and Germany. Meet the company and our principles.",
    },
    eyebrow: "About Huurbaken",
    title: "A long-term owner, not a quick trader",
    lead: "Huurbaken was founded in 2014 in Düsseldorf and has had an office in Utrecht since 2018. We buy rental homes to keep them, and we look after the tenants who live in them.",
    story: [
      "Our founders worked for years on the selling side of the property market. They saw how hard it was for private landlords to sell a tenanted home: buyers asked for vacant possession, tenants felt uncertain and sales dragged on.",
      "So we decided to become the buyer we were missing. We pay with our own capital, so there is no financing condition, and we keep the properties in our portfolio. Our own management team takes over the contact with tenants.",
    ],
    principles: {
      title: "Our principles",
      items: [
        { title: "Fair price, explained", text: "Every offer comes with the calculation behind it. You see how rent, condition and location add up to the price." },
        { title: "Tenants first", text: "We never buy to empty a building. Leases continue and our tenants can reach a local contact person." },
        { title: "Do what we say", text: "Our offer is firm. We do not lower the price after the inspection unless we find something you did not know either." },
      ],
    },
    team: {
      title: "The people you will speak to",
      members: [
        { name: "Lotte Verhoeven", role: "Acquisitions Netherlands" },
        { name: "Jonas Hartmann", role: "Acquisitions Germany" },
        { name: "Sem de Graaf", role: "Valuation & due diligence" },
      ],
    },
  },
  faqPage: {
    meta: {
      title: "Frequently asked questions",
      description: "Answers about selling tenanted property to Huurbaken: tenants, price, costs, timing and the notary.",
    },
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    lead: "Is your question not listed? Call us or send a message, we answer within one working day.",
  },
  faq: [
    {
      q: "Do my tenants have to leave?",
      a: "No. We buy with the tenants in place and take over every lease unchanged. The rent, contract terms and deposit stay as they are.",
    },
    {
      q: "How do you determine the price?",
      a: "We look at the current rents, the condition of the building, the location and the rules that apply to the rent. You receive the calculation with the offer so you can check it.",
    },
    {
      q: "What does selling to Huurbaken cost me?",
      a: "Nothing. We pay the valuation, notary, land registry and legal review of the leases. You pay no agent fees.",
    },
    {
      q: "How fast can the sale be completed?",
      a: "On average six weeks from first contact. If you need it faster, a transfer in three to four weeks is often possible. Later is also fine.",
    },
    {
      q: "Is the offer subject to financing?",
      a: "No. We buy with our own capital. Our written offer has no financing condition.",
    },
    {
      q: "Do you also buy a single apartment?",
      a: "Yes. We buy single rented homes and apartments as well as complete buildings and portfolios.",
    },
    {
      q: "Who informs the tenants?",
      a: "We do it together with you, by letter and, if you wish, in person. Tenants get a fixed contact person at Huurbaken from day one.",
    },
    {
      q: "Am I obliged to sell after requesting an offer?",
      a: "No. Requesting an offer and the valuation visit are free and without obligation.",
    },
  ],
  contactPage: {
    meta: {
      title: "Request an offer",
      description: "Leave your details and receive a free, no-obligation offer for your rented property from Huurbaken.",
    },
    eyebrow: "Request an offer",
    title: "Tell us about your property",
    lead: "It takes about two minutes. We call you within one working day.",
    direct: {
      title: "Prefer to talk directly?",
      text: "Our acquisition team is available on working days from 8:30 to 17:30.",
      phone: "Call",
      email: "Email",
    },
    offices: "Offices",
  },
  privacyPage: {
    meta: { title: "Privacy statement", description: "How Huurbaken handles the personal data you share with us." },
    title: "Privacy statement",
    updated: "Last updated: 1 December 2026",
    sections: [
      {
        title: "What we collect",
        text: "When you request an offer we collect your name, email address, phone number and the details of your property. We use this data only to contact you about selling your property.",
      },
      {
        title: "How long we keep it",
        text: "If no sale follows, we delete your data within 12 months of your last contact with us. You can ask us to delete it earlier at any time.",
      },
      {
        title: "Who sees it",
        text: "Only the Huurbaken acquisition team. We do not sell your data and do not share it with third parties for marketing.",
      },
      {
        title: "Your rights",
        text: "You can ask to see, correct or delete your data by emailing us. You can also file a complaint with your national data protection authority.",
      },
    ],
    cookies: {
      title: "Cookies",
      text: "We set one essential cookie, NEXT_LOCALE, to remember the language you chose. It stays for one year. Your choice to close the cookie notice is saved in your browser's local storage. We use no analytics, tracking or advertising cookies.",
    },
    note: "This is a demonstration website. Huurbaken is a fictional company and all data on this site is test data.",
  },
  leadForm: {
    steps: ["Your property", "Your details"],
    stepLabel: "Step {current} of {total}",
    fields: {
      propertyType: "Type of property",
      units: "Number of rental units",
      tenancyStatus: "Current occupancy",
      postcode: "Postcode",
      city: "City",
      fullName: "Full name",
      email: "Email address",
      phone: "Phone number",
      preferredContact: "How should we contact you?",
      message: "Anything we should know? (optional)",
      consent: "I agree that Huurbaken uses my details to contact me about my property, as described in the",
      privacyLink: "privacy statement",
    },
    placeholders: {
      postcode: "1012 AB",
      city: "Amsterdam",
      fullName: "Jan de Vries",
      email: "you@example.com",
      phone: "+31 6 12345678",
      message: "For example: inherited, tenants on long contracts, maintenance planned…",
    },
    options: {
      propertyType: {
        "single-family": "Single-family home",
        apartment: "Apartment",
        "apartment-building": "Apartment building",
        portfolio: "Portfolio (several addresses)",
        "mixed-use": "Mixed-use building",
      },
      tenancyStatus: {
        "fully-let": "Fully let",
        "partly-let": "Partly let",
        vacant: "Vacant",
      },
      preferredContact: { phone: "Phone", email: "Email" },
    },
    next: "Next step",
    back: "Back",
    submit: "Request my free offer",
    submitting: "Sending…",
    privacyNote: "We never share your details. No spam, no obligation.",
    errors: {
      required: "This field is required",
      fullName: "Enter your full name",
      email: "Enter a valid email address",
      phone: "Enter a valid phone number",
      postcode: "Enter a valid postcode (e.g. 1012 AB or 40213)",
      units: "Enter a number between 1 and 500",
      consent: "Please agree so we can contact you",
      generic: "Something went wrong while sending. Please try again or call us.",
      rateLimited: "Too many attempts. Please wait a few minutes or call us.",
      invalid: "Some details are missing or incorrect. Please check the highlighted fields.",
    },
    success: {
      title: "Thank you, we have received your request",
      text: "An acquisition manager will contact you within one working day.",
      reference: "Your reference",
      duplicate: "We already received a request from you today. We will use the same reference.",
      again: "Submit another property",
    },
  },
  toast: {
    close: "Close notification",
  },
  footer: {
    tagline: "Direct buyer of rented homes and buildings in the Netherlands and Germany.",
    company: "Company",
    help: "Help",
    contact: "Contact",
    privacy: "Privacy",
    rights: "All rights reserved.",
    social: "Huurbaken on {network}",
  },
  cookieNotice: {
    title: "We use cookies",
    text: "This site only uses one essential cookie to remember your language. We do not use tracking or advertising cookies.",
    accept: "Got it",
    policy: "Privacy statement",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    back: "Back to home",
  },
  error: {
    title: "Something went wrong",
    text: "Please try again. If the problem continues, call us.",
    retry: "Try again",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Widen<R>
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

export type Dictionary = Widen<typeof en>;

export default en satisfies Dictionary;
