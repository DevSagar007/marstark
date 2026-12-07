import type { Dictionary } from "./en";

/** Nederlandse teksten. Vorm moet gelijk zijn aan en.ts (afgedwongen door `Dictionary`). */
const nl: Dictionary = {
  meta: {
    title: "Huurbaken — Wij kopen verhuurde woningen en panden",
    description:
      "Verkoop uw verhuurde woning of appartementencomplex rechtstreeks aan Huurbaken. Uw huurders blijven, u ontvangt binnen 5 werkdagen een vast bod en betaalt geen makelaarskosten.",
  },
  nav: {
    home: "Home",
    howItWorks: "Werkwijze",
    situations: "Voor wie",
    about: "Over ons",
    faq: "Veelgestelde vragen",
    contact: "Contact",
    cta: "Vraag een bod aan",
    menu: "Menu",
    close: "Menu sluiten",
    skip: "Direct naar inhoud",
    language: "Taal",
  },
  home: {
    hero: {
      eyebrow: "Directe koper van verhuurd vastgoed",
      title: "Verkoop uw verhuurde woning. Uw huurders blijven.",
      lead: "Huurbaken koopt verhuurde woningen en appartementencomplexen rechtstreeks van eigenaren in Nederland en Duitsland. Geen bezichtigingen met vreemden, geen makelaarskosten en binnen vijf werkdagen een vast bod.",
      primary: "Vraag een gratis bod aan",
      secondary: "Zo werkt het",
      points: ["Huurcontracten blijven ongewijzigd", "Geen makelaars- of notariskosten voor u", "Overdracht op de datum die u kiest"],
      imageAlt: "Grachtenpanden met trapgevels langs het water",
    },
    trust: {
      label: "Huurbaken in cijfers",
      items: [
        { value: "1.240+", label: "huurwoningen gekocht sinds 2014" },
        { value: "5 dagen", label: "tot een schriftelijk, vast bod" },
        { value: "€0", label: "makelaarskosten voor de verkoper" },
        { value: "9,1", label: "gemiddeld cijfer van verkopers" },
      ],
    },
    process: {
      eyebrow: "Werkwijze",
      title: "Van eerste gesprek tot overdracht in vier stappen",
      lead: "Eén vaste contactpersoon begeleidt uw verkoop van begin tot eind. U weet altijd wat de volgende stap is.",
      cta: "Bekijk de volledige werkwijze",
    },
    situations: {
      eyebrow: "Voor wie",
      title: "Eigenaren van wie wij meestal kopen",
      cta: "Alle situaties",
    },
    why: {
      eyebrow: "Waarom eigenaren voor ons kiezen",
      title: "Verhuurd vastgoed verkopen is anders. Daar zijn wij op ingericht.",
      lead: "De meeste kopers willen een lege woning. Wij kopen met de huurders erin, zodat u geen huurcontracten hoeft op te zeggen of af te wachten.",
      items: [
        {
          title: "Huurders zijn beschermd",
          text: "Wij nemen elk huurcontract over zoals het is. Huur, voorwaarden en borg blijven gelijk, en we informeren de huurders samen met u.",
        },
        {
          title: "Zekerheid over de prijs",
          text: "Ons bod is vast en zonder financieringsvoorbehoud. Wat u tekent, ontvangt u bij de notaris.",
        },
        {
          title: "Wij regelen het papierwerk",
          text: "Energielabels, huurtoetsing, notaris en huurdersbrieven. Ons team bereidt het voor, u controleert het.",
        },
        {
          title: "Uw planning",
          text: "Overdracht binnen vier weken of over zes maanden: u kiest de datum die past bij uw belastingjaar of plannen.",
        },
      ],
    },
    acquisitions: {
      eyebrow: "Recente aankopen",
      title: "Panden die wij onlangs kochten",
      lead: "Een selectie van afgeronde aankopen. Adressen laten we weg om de huurders te beschermen.",
      units: (n: number) => (n === 1 ? "1 huureenheid" : `${n} huureenheden`),
      days: (n: number) => `Afgerond in ${n} dagen`,
    },
    testimonials: {
      eyebrow: "Verkopers over Huurbaken",
      title: "Wat eigenaren zeggen na de verkoop",
      items: [
        {
          quote:
            "Ik erfde een pand met zes huurders en wist niet waar ik moest beginnen. Huurbaken legde elke stap uit en de huurders merkten nauwelijks iets van de eigendomswissel.",
          name: "Marieke J.",
          detail: "Verkocht 6 appartementen in Utrecht",
        },
        {
          quote:
            "Twee makelaars adviseerden te wachten tot de woningen leeg waren. Huurbaken deed een bod met de huurders erin en zeven weken later zaten we bij de notaris.",
          name: "Klaus W.",
          detail: "Verkocht een winkel-woonpand in Düsseldorf",
        },
        {
          quote: "Helder bod, geen onderhandeling achteraf. Het bedrag in de biedingsbrief was het bedrag op de nota van afrekening.",
          name: "Ahmed B.",
          detail: "Verkocht een verhuurde woning in Haarlem",
        },
      ],
    },
    faq: {
      eyebrow: "Vragen",
      title: "Veelgestelde vragen",
      cta: "Alle vragen",
    },
    form: {
      eyebrow: "Gratis en vrijblijvend",
      title: "Ontdek wat wij voor uw pand zouden bieden",
      lead: "Vertel ons over het pand. Een aankoopmanager belt u binnen één werkdag om de volgende stappen te bespreken.",
      bullets: ["Reactie binnen 1 werkdag", "Gratis waardebepaling ter plaatse", "U zit nooit vast aan verkoop"],
    },
  },
  process: {
    steps: [
      {
        title: "Vertel ons over uw pand",
        text: "Vul het formulier in of bel ons. We vragen naar het adres, het aantal eenheden en de huidige huurcontracten.",
      },
      {
        title: "Waardebepaling en bezoek",
        text: "We bekijken huren en contracten en bezoeken het pand samen met u. Woningen van huurders betreden we alleen met hun toestemming.",
      },
      {
        title: "Vast schriftelijk bod",
        text: "Binnen vijf werkdagen na het bezoek ontvangt u een schriftelijk bod, 14 dagen geldig en zonder financieringsvoorbehoud.",
      },
      {
        title: "Notaris en overdracht",
        text: "Wij regelen de notaris van uw keuze, betalen de kosten en informeren samen met u de huurders. Op de dag van overdracht staat het geld op uw rekening.",
      },
    ],
  },
  howItWorksPage: {
    meta: {
      title: "Werkwijze",
      description: "Van eerste gesprek tot overdracht bij de notaris: zo koopt Huurbaken verhuurd vastgoed in vier stappen.",
    },
    eyebrow: "Werkwijze",
    title: "Een heldere verkoop, in vier stappen",
    lead: "Verkopen aan Huurbaken duurt gemiddeld zes weken van het eerste gesprek tot de overdracht. Dit gebeurt er in elke stap.",
    costs: {
      title: "Wat het u kost",
      lead: "Verkopen aan Huurbaken is kosteloos. Wij betalen:",
      items: ["Waardebepaling en bouwkundige keuring", "Notaris en leveringsakte", "Kadasterkosten", "Juridische toets van de huurcontracten"],
      note: "U lost alleen een eventuele bestaande hypotheek af uit de opbrengst.",
    },
    timeline: {
      title: "Gebruikelijke planning",
      items: [
        { when: "Dag 1", what: "Kennismakingsgesprek" },
        { when: "Week 1", what: "Bezoek en documentcheck" },
        { when: "Week 2", what: "Schriftelijk, vast bod" },
        { when: "Week 4–8", what: "Overdracht bij de notaris" },
      ],
    },
  },
  situationsPage: {
    meta: {
      title: "Voor wie",
      description: "Geërfd vastgoed, stoppende verhuurders, portefeuilles en panden met zittende huurders: situaties waarin Huurbaken koopt.",
    },
    eyebrow: "Voor wie",
    title: "Elke verkoop heeft een reden. De meeste kennen wij.",
    lead: "Wij kopen losse verhuurde woningen en ook complete panden en portefeuilles. Dit zijn de situaties die we het vaakst zien.",
    items: [
      {
        title: "Geërfd vastgoed",
        text: "U heeft een verhuurde woning of een pand geërfd en wilt geen verhuurder worden. Wij kopen snel en regelen het papierwerk met alle erfgenamen.",
      },
      {
        title: "Stoppende verhuurder",
        text: "U verhuurt al jaren en wilt stoppen. Wij kopen uw hele portefeuille in één keer, zodat u niet per woning hoeft te verkopen.",
      },
      {
        title: "Huurders die blijven",
        text: "Een beschermd huurcontract maakt een gewone verkoop lastig. Voor ons is dat normaal: wij kopen met elk contract erin.",
      },
      {
        title: "Achterstallig onderhoud",
        text: "Dak, kozijnen of installaties moeten worden aangepakt. Wij nemen het mee in de prijs en u hoeft niet eerst te renoveren.",
      },
      {
        title: "Nieuwe regels en belastingen",
        text: "Huurregulering, eisen aan het energielabel en hogere belastingen maken verhuren minder aantrekkelijk. Wij nemen die verplichtingen over.",
      },
      {
        title: "Gedeeld eigendom splitsen",
        text: "Partners of familieleden willen uit elkaar. Eén koper en één vaste prijs maken dat voor iedereen eenvoudiger.",
      },
    ],
    types: {
      title: "Wat wij kopen",
      items: [
        "Eengezinswoningen",
        "Appartementen en flats",
        "Appartementencomplexen",
        "Winkel-woonpanden",
        "Portefeuilles van 2 tot 200 eenheden",
      ],
      area: "In Nederland en Noordrijn-Westfalen (Duitsland).",
    },
  },
  aboutPage: {
    meta: {
      title: "Over ons",
      description: "Huurbaken is een langetermijneigenaar van huurwoningen in Nederland en Duitsland. Maak kennis met ons bedrijf en onze principes.",
    },
    eyebrow: "Over Huurbaken",
    title: "Een langetermijneigenaar, geen snelle handelaar",
    lead: "Huurbaken werd in 2014 opgericht in Düsseldorf en heeft sinds 2018 een kantoor in Utrecht. Wij kopen huurwoningen om ze te behouden, en we zorgen voor de huurders die er wonen.",
    story: [
      "Onze oprichters werkten jarenlang aan de verkoopkant van de vastgoedmarkt. Ze zagen hoe moeilijk het voor particuliere verhuurders was om een verhuurde woning te verkopen: kopers vroegen om een lege oplevering, huurders voelden zich onzeker en verkopen sleepten zich voort.",
      "Daarom besloten we de koper te worden die ontbrak. We betalen met eigen vermogen, dus zonder financieringsvoorbehoud, en we houden de panden in onze portefeuille. Ons eigen beheerteam neemt het contact met de huurders over.",
    ],
    principles: {
      title: "Onze principes",
      items: [
        { title: "Eerlijke prijs, uitgelegd", text: "Bij elk bod hoort de berekening erachter. U ziet hoe huur, staat en locatie samen de prijs vormen." },
        { title: "Huurders voorop", text: "Wij kopen nooit om een pand leeg te krijgen. Contracten lopen door en onze huurders hebben een lokaal aanspreekpunt." },
        { title: "Doen wat we zeggen", text: "Ons bod is vast. We verlagen de prijs na de keuring niet, tenzij we iets vinden wat u ook niet wist." },
      ],
    },
    team: {
      title: "Met wie u spreekt",
      members: [
        { name: "Lotte Verhoeven", role: "Aankoop Nederland" },
        { name: "Jonas Hartmann", role: "Aankoop Duitsland" },
        { name: "Sem de Graaf", role: "Waardering & due diligence" },
      ],
    },
  },
  faqPage: {
    meta: {
      title: "Veelgestelde vragen",
      description: "Antwoorden over het verkopen van verhuurd vastgoed aan Huurbaken: huurders, prijs, kosten, planning en notaris.",
    },
    eyebrow: "Veelgestelde vragen",
    title: "Veelgestelde vragen",
    lead: "Staat uw vraag er niet bij? Bel ons of stuur een bericht, we antwoorden binnen één werkdag.",
  },
  faq: [
    {
      q: "Moeten mijn huurders vertrekken?",
      a: "Nee. Wij kopen met de huurders erin en nemen elk huurcontract ongewijzigd over. Huur, voorwaarden en borg blijven zoals ze zijn.",
    },
    {
      q: "Hoe bepaalt u de prijs?",
      a: "We kijken naar de huidige huren, de staat van het pand, de locatie en de regels die voor de huur gelden. U ontvangt de berekening bij het bod, zodat u die kunt controleren.",
    },
    {
      q: "Wat kost verkopen aan Huurbaken mij?",
      a: "Niets. Wij betalen de waardebepaling, notaris, het Kadaster en de juridische toets van de huurcontracten. U betaalt geen makelaarskosten.",
    },
    {
      q: "Hoe snel kan de verkoop rond zijn?",
      a: "Gemiddeld zes weken na het eerste contact. Moet het sneller, dan is overdracht binnen drie tot vier weken vaak mogelijk. Later mag ook.",
    },
    {
      q: "Geldt er een financieringsvoorbehoud?",
      a: "Nee. Wij kopen met eigen vermogen. Ons schriftelijke bod heeft geen financieringsvoorbehoud.",
    },
    {
      q: "Kopen jullie ook één appartement?",
      a: "Ja. Wij kopen losse verhuurde woningen en appartementen en ook complete panden en portefeuilles.",
    },
    {
      q: "Wie informeert de huurders?",
      a: "Dat doen we samen met u, per brief en desgewenst persoonlijk. Huurders krijgen vanaf dag één een vast aanspreekpunt bij Huurbaken.",
    },
    {
      q: "Zit ik ergens aan vast als ik een bod aanvraag?",
      a: "Nee. Een bod aanvragen en het bezoek voor de waardebepaling zijn gratis en vrijblijvend.",
    },
  ],
  contactPage: {
    meta: {
      title: "Bod aanvragen",
      description: "Laat uw gegevens achter en ontvang een gratis, vrijblijvend bod op uw verhuurde woning of pand van Huurbaken.",
    },
    eyebrow: "Bod aanvragen",
    title: "Vertel ons over uw pand",
    lead: "Het kost ongeveer twee minuten. We bellen u binnen één werkdag.",
    direct: {
      title: "Liever direct contact?",
      text: "Ons aankoopteam is op werkdagen bereikbaar van 8.30 tot 17.30 uur.",
      phone: "Bel",
      email: "E-mail",
    },
    offices: "Kantoren",
  },
  privacyPage: {
    meta: { title: "Privacyverklaring", description: "Hoe Huurbaken omgaat met de persoonsgegevens die u met ons deelt." },
    title: "Privacyverklaring",
    updated: "Laatst bijgewerkt: 1 december 2026",
    sections: [
      {
        title: "Wat wij verzamelen",
        text: "Wanneer u een bod aanvraagt, verzamelen wij uw naam, e-mailadres, telefoonnummer en de gegevens van uw pand. We gebruiken deze gegevens alleen om contact met u op te nemen over de verkoop.",
      },
      {
        title: "Hoe lang wij het bewaren",
        text: "Volgt er geen verkoop, dan verwijderen wij uw gegevens binnen 12 maanden na uw laatste contact met ons. U kunt ons op elk moment vragen ze eerder te verwijderen.",
      },
      {
        title: "Wie het ziet",
        text: "Alleen het aankoopteam van Huurbaken. Wij verkopen uw gegevens niet en delen ze niet met derden voor marketing.",
      },
      {
        title: "Uw rechten",
        text: "U kunt uw gegevens inzien, laten corrigeren of laten verwijderen door ons te mailen. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.",
      },
    ],
    cookies: {
      title: "Cookies",
      text: "Wij plaatsen één noodzakelijke cookie, NEXT_LOCALE, om de taal te onthouden die u kiest. Deze blijft één jaar bewaard. Dat u de cookiemelding heeft gesloten, wordt opgeslagen in de lokale opslag van uw browser. Wij gebruiken geen analyse-, tracking- of advertentiecookies.",
    },
    note: "Dit is een demonstratiewebsite. Huurbaken is een fictief bedrijf en alle gegevens op deze site zijn testgegevens.",
  },
  leadForm: {
    steps: ["Uw pand", "Uw gegevens"],
    stepLabel: "Stap {current} van {total}",
    fields: {
      propertyType: "Type vastgoed",
      units: "Aantal huureenheden",
      tenancyStatus: "Huidige bewoning",
      postcode: "Postcode",
      city: "Plaats",
      fullName: "Volledige naam",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      preferredContact: "Hoe mogen we contact opnemen?",
      message: "Iets wat we moeten weten? (optioneel)",
      consent: "Ik ga ermee akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen over mijn pand, zoals beschreven in de",
      privacyLink: "privacyverklaring",
    },
    placeholders: {
      postcode: "1012 AB",
      city: "Amsterdam",
      fullName: "Jan de Vries",
      email: "u@voorbeeld.nl",
      phone: "06 12345678",
      message: "Bijvoorbeeld: geërfd, huurders met lange contracten, onderhoud gepland…",
    },
    options: {
      propertyType: {
        "single-family": "Eengezinswoning",
        apartment: "Appartement",
        "apartment-building": "Appartementencomplex",
        portfolio: "Portefeuille (meerdere adressen)",
        "mixed-use": "Winkel-woonpand",
      },
      tenancyStatus: {
        "fully-let": "Volledig verhuurd",
        "partly-let": "Deels verhuurd",
        vacant: "Leeg",
      },
      preferredContact: { phone: "Telefoon", email: "E-mail" },
    },
    next: "Volgende stap",
    back: "Terug",
    submit: "Vraag mijn gratis bod aan",
    submitting: "Versturen…",
    privacyNote: "We delen uw gegevens nooit. Geen spam, geen verplichtingen.",
    errors: {
      required: "Dit veld is verplicht",
      fullName: "Vul uw volledige naam in",
      email: "Vul een geldig e-mailadres in",
      phone: "Vul een geldig telefoonnummer in",
      postcode: "Vul een geldige postcode in (bijv. 1012 AB of 40213)",
      units: "Vul een aantal tussen 1 en 500 in",
      consent: "Geef akkoord zodat we contact kunnen opnemen",
      generic: "Er ging iets mis bij het versturen. Probeer het opnieuw of bel ons.",
      rateLimited: "Te veel pogingen. Wacht een paar minuten of bel ons.",
      invalid: "Er ontbreken gegevens of ze kloppen niet. Controleer de gemarkeerde velden.",
    },
    success: {
      title: "Bedankt, wij hebben uw aanvraag ontvangen",
      text: "Een aankoopmanager neemt binnen één werkdag contact met u op.",
      reference: "Uw referentie",
      duplicate: "We hebben vandaag al een aanvraag van u ontvangen. We gebruiken dezelfde referentie.",
      again: "Nog een pand aanmelden",
    },
  },
  toast: {
    close: "Melding sluiten",
  },
  footer: {
    tagline: "Directe koper van verhuurde woningen en panden in Nederland en Duitsland.",
    company: "Bedrijf",
    help: "Hulp",
    contact: "Contact",
    privacy: "Privacy",
    rights: "Alle rechten voorbehouden.",
    social: "Huurbaken op {network}",
  },
  cookieNotice: {
    title: "Wij gebruiken cookies",
    text: "Deze site gebruikt alleen één noodzakelijke cookie om uw taalkeuze te onthouden. Wij gebruiken geen tracking- of advertentiecookies.",
    accept: "Begrepen",
    policy: "Privacyverklaring",
  },
  notFound: {
    title: "Pagina niet gevonden",
    text: "De pagina die u zoekt bestaat niet of is verplaatst.",
    back: "Terug naar home",
  },
  error: {
    title: "Er ging iets mis",
    text: "Probeer het opnieuw. Blijft het probleem bestaan, bel ons dan.",
    retry: "Opnieuw proberen",
  },
};

export default nl;
