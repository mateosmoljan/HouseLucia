import type { Metadata } from "next";
import { getMessages } from "next-intl/server";

export const siteUrl = "https://www.houselucia.hr";
export const locales = ["en", "de", "hr", "it"] as const;
export type Locale = (typeof locales)[number];
export type SeoPage =
  | "home"
  | "house"
  | "pricelist"
  | "photogallery"
  | "surroundings"
  | "events"
  | "contact";

const paths: Record<SeoPage, string> = {
  home: "",
  house: "/house-lucia",
  pricelist: "/pricelist",
  photogallery: "/photogallery",
  surroundings: "/surroundings",
  events: "/events",
  contact: "/contact",
};

export const ogImagePath = "/assets/images/i/42.jpg";

const eventsOgImage = {
  path: "/assets/images/events/marquee-day.webp",
  width: 1086,
  height: 1448,
  alt: {
    en: "Yellow House Lucia with a clear event marquee in the courtyard by day",
    de: "Gelbes Haus House Lucia mit einem klaren Festzelt im Hof bei Tag",
    hr: "Žuta kuća House Lucia s prozirnim šatorom u dvorištu danju",
    it: "Casa gialla House Lucia con una tensostruttura trasparente nel cortile di giorno",
  },
} as const;

const ogLocale: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  hr: "hr_HR",
  it: "it_IT",
};

const copy: Record<
  Locale,
  Record<SeoPage, { title: string; description: string; crumb: string }>
> = {
  en: {
    home: {
      title: "Villa with pool in Vodnjan | House Lucia, Istria",
      description:
        "House Lucia is a holiday villa with a private pool, jacuzzi and sauna in Vodnjan, Istria. Near Pula and the Brijuni Islands. From 190 EUR a night, up to 12 guests.",
      crumb: "House Lucia",
    },
    house: {
      title: "House Lucia | Holiday villa with pool in Vodnjan",
      description:
        "Two apartments and six bedrooms at House Lucia in Vodnjan, with a private pool, jacuzzi, sauna and parking. Near Pula and Brijuni. Sleeps 12.",
      crumb: "House Lucia",
    },
    pricelist: {
      title: "House Lucia prices | Villa in Vodnjan from 190 EUR",
      description:
        "Nightly prices for House Lucia in Vodnjan start from 190 EUR. Minimum stay is 2 nights. Send a direct booking inquiry to the owner.",
      crumb: "Pricelist",
    },
    photogallery: {
      title: "House Lucia photos | Pool villa in Vodnjan, Istria",
      description:
        "Photos of House Lucia in Vodnjan: the private pool, jacuzzi, interiors, terrace and garden, near Pula and the Brijuni Islands.",
      crumb: "Photogallery",
    },
    surroundings: {
      title: "Vodnjan, Pula and Brijuni | Near House Lucia",
      description:
        "House Lucia in Vodnjan is close to Pula, the Brijuni Islands, the Roman amphitheatre, Pula Aquarium, Aquacolors and Istrian beaches.",
      crumb: "Surroundings",
    },
    events: {
      title: "Unforgettable celebrations | House Lucia, Vodnjan",
      description:
        "Celebrations at House Lucia in Vodnjan, a vintage car ride, and larger events with Villa Luxury Ulika and a VISAEM marquee.",
      crumb: "Events",
    },
    contact: {
      title: "Book House Lucia | Villa with pool in Vodnjan",
      description:
        "Send a booking inquiry for House Lucia in Vodnjan, Istria. Email houseluciainfo@gmail.com or use the contact form. Direct reply from the owner.",
      crumb: "Contact",
    },
  },
  de: {
    home: {
      title: "Villa mit Pool in Vodnjan | House Lucia, Istrien",
      description:
        "House Lucia ist eine Ferienvilla mit privatem Pool, Jacuzzi und Sauna in Vodnjan, Istrien. Nahe Pula und den Brijuni-Inseln. Ab 190 EUR pro Nacht, bis 12 Gäste.",
      crumb: "House Lucia",
    },
    house: {
      title: "House Lucia | Ferienvilla mit Pool in Vodnjan",
      description:
        "Zwei Wohnungen und sechs Schlafzimmer in Vodnjan, mit Pool, Jacuzzi, Sauna und Parkplatz. Nahe Pula und Brijuni. Bis zu 12 Gäste.",
      crumb: "House Lucia",
    },
    pricelist: {
      title: "House Lucia Preise | Villa in Vodnjan ab 190 EUR",
      description:
        "Übernachtungspreise für House Lucia in Vodnjan ab 190 EUR. Mindestaufenthalt 2 Nächte. Buchungsanfrage direkt an die Eigentümerin.",
      crumb: "Preisliste",
    },
    photogallery: {
      title: "House Lucia Fotos | Poolvilla in Vodnjan, Istrien",
      description:
        "Fotos von House Lucia in Vodnjan: privater Pool, Jacuzzi, Innenräume, Terrasse und Garten, nahe Pula und den Brijuni-Inseln.",
      crumb: "Fotogalerie",
    },
    surroundings: {
      title: "Vodnjan, Pula und Brijuni | Nahe House Lucia",
      description:
        "House Lucia in Vodnjan liegt nahe Pula, den Brijuni-Inseln, dem römischen Amphitheater, dem Aquarium Pula, Aquacolors und Stränden in Istrien.",
      crumb: "Umgebung",
    },
    events: {
      title: "Unvergessliche Feiern | House Lucia, Vodnjan",
      description:
        "Feiern in House Lucia in Vodnjan, eine Oldtimerfahrt und größere Events mit Villa Luxury Ulika und einem VISAEM-Festzelt.",
      crumb: "Events",
    },
    contact: {
      title: "House Lucia buchen | Villa mit Pool in Vodnjan",
      description:
        "Buchungsanfrage für House Lucia in Vodnjan, Istrien. E-Mail houseluciainfo@gmail.com oder Kontaktformular. Direkte Antwort der Eigentümerin.",
      crumb: "Kontakt",
    },
  },
  hr: {
    home: {
      title: "Vila s bazenom u Vodnjanu | House Lucia, Istra",
      description:
        "House Lucia je kuća za odmor s privatnim bazenom, jacuzzijem i saunom u Vodnjanu, Istra. Blizu Pule i Brijuna. Od 190 EUR po noći, do 12 gostiju.",
      crumb: "House Lucia",
    },
    house: {
      title: "House Lucia | Kuća za odmor s bazenom u Vodnjanu",
      description:
        "Dva stana i šest spavaćih soba u Vodnjanu, s bazenom, jacuzzijem, saunom i parkingom. Blizu Pule i Brijuna. Do 12 gostiju.",
      crumb: "House Lucia",
    },
    pricelist: {
      title: "Cjenik House Lucia | Vila u Vodnjanu od 190 EUR",
      description:
        "Cijene noćenja u House Lucia u Vodnjanu počinju od 190 EUR. Minimalan boravak je 2 noći. Pošaljite upit izravno vlasnici.",
      crumb: "Cjenik",
    },
    photogallery: {
      title: "Fotografije House Lucia | Vila s bazenom, Vodnjan",
      description:
        "Fotografije House Lucia u Vodnjanu: privatni bazen, jacuzzi, interijer, terasa i vrt, blizu Pule i Brijunskih otoka.",
      crumb: "Fotogalerija",
    },
    surroundings: {
      title: "Vodnjan, Pula i Brijuni | Blizu House Lucia",
      description:
        "House Lucia u Vodnjanu je blizu Pule, Brijunskih otoka, rimske arene, akvarija u Puli, Aquacolorsa i istarskih plaža.",
      crumb: "Okolica",
    },
    events: {
      title: "Nezaboravne proslave | House Lucia, Vodnjan",
      description:
        "Proslave u House Lucia u Vodnjanu, vožnja oldtimerom i veći eventi s Villa Luxury Ulika i šatorom VISAEM.",
      crumb: "Događaji",
    },
    contact: {
      title: "Rezervirajte House Lucia | Vila s bazenom u Vodnjanu",
      description:
        "Pošaljite upit za House Lucia u Vodnjanu, Istra. E-pošta houseluciainfo@gmail.com ili obrazac za kontakt. Izravan odgovor vlasnice.",
      crumb: "Kontakt",
    },
  },
  it: {
    home: {
      title: "Villa con piscina a Vodnjan | House Lucia, Istria",
      description:
        "House Lucia è una villa con piscina privata, jacuzzi e sauna a Vodnjan, in Istria. Vicino a Pola e alle isole Brioni. Da 190 EUR a notte, fino a 12 ospiti.",
      crumb: "House Lucia",
    },
    house: {
      title: "House Lucia | Villa con piscina a Vodnjan",
      description:
        "Due appartamenti e sei camere a Vodnjan, con piscina privata, jacuzzi, sauna e parcheggio. Vicino a Pola e Brioni. Fino a 12 ospiti.",
      crumb: "House Lucia",
    },
    pricelist: {
      title: "Prezzi House Lucia | Villa a Vodnjan da 190 EUR",
      description:
        "I prezzi a notte di House Lucia a Vodnjan partono da 190 EUR. Soggiorno minimo 2 notti. Invia una richiesta diretta alla proprietaria.",
      crumb: "Listino prezzi",
    },
    photogallery: {
      title: "Foto House Lucia | Villa con piscina a Vodnjan",
      description:
        "Foto di House Lucia a Vodnjan: piscina privata, jacuzzi, interni, terrazza e giardino, vicino a Pola e alle isole Brioni.",
      crumb: "Galleria fotografica",
    },
    surroundings: {
      title: "Vodnjan, Pola e Brioni | Vicino a House Lucia",
      description:
        "House Lucia a Vodnjan è vicina a Pola, alle isole Brioni, all'anfiteatro romano, all'acquario di Pola, ad Aquacolors e alle spiagge dell'Istria.",
      crumb: "Dintorni",
    },
    events: {
      title: "Festeggiamenti indimenticabili | House Lucia, Vodnjan",
      description:
        "Feste a House Lucia a Vodnjan, un giro in auto d'epoca ed eventi più grandi con Villa Luxury Ulika e una tensostruttura VISAEM.",
      crumb: "Eventi",
    },
    contact: {
      title: "Prenota House Lucia | Villa con piscina a Vodnjan",
      description:
        "Invia una richiesta per House Lucia a Vodnjan, in Istria. Email houseluciainfo@gmail.com o il modulo di contatto. Risposta diretta della proprietaria.",
      crumb: "Contatti",
    },
  },
};

const faqCopy: Record<
  Locale,
  { heading: string; items: { question: string; answer: string }[] }
> = {
  en: {
    heading: "Questions before you enquire",
    items: [
      {
        question: "Where is House Lucia?",
        answer:
          "House Lucia is at Antonio Smareglia 50, 52100 Vodnjan, Istria, Croatia. The sea and the beach are about 7 km away, and Pula airport is 17.9 km away.",
      },
      {
        question: "Is this a villa with a pool near Pula and Brijuni?",
        answer:
          "Yes. The house has a private pool, a jacuzzi and a sauna, and the terrace looks towards the Brijuni Islands. Pula, with its Roman amphitheatre and aquarium, is a short drive away. Brijuni National Park, Aquacolors and Istralandia are among the places listed to visit.",
      },
      {
        question: "How many guests can stay?",
        answer:
          "Up to 12 people. The house is divided into two apartments: four bedrooms and two bathrooms on the first floor, and two bedrooms, a bathroom and an extra WC on the lower level.",
      },
      {
        question: "What is the price?",
        answer:
          "From 190 EUR per night, depending on the season, the length of stay and the number of guests. The minimum stay is 2 nights. The price list sets out what is included and the booking conditions.",
      },
      {
        question: "How do I book, and are pets allowed?",
        answer:
          "Send an inquiry with the contact form or email houseluciainfo@gmail.com. To secure the reservation, 30% is paid in advance and the rest on arrival. Check-in is from 4 pm and check-out is by 10 am. Pets are not permitted.",
      },
    ],
  },
  de: {
    heading: "Fragen vor der Anfrage",
    items: [
      {
        question: "Wo liegt House Lucia?",
        answer:
          "House Lucia liegt in der Antonio Smareglia 50, 52100 Vodnjan, Istrien, Kroatien. Meer und Strand sind etwa 7 km entfernt, der Flughafen Pula 17,9 km.",
      },
      {
        question: "Ist das eine Villa mit Pool nahe Pula und den Brijuni?",
        answer:
          "Ja. Das Haus hat einen privaten Pool, einen Jacuzzi und eine Sauna, und die Terrasse blickt auf die Brijuni-Inseln. Pula mit dem römischen Amphitheater und dem Aquarium ist eine kurze Fahrt entfernt. Der Nationalpark Brijuni, Aquacolors und Istralandia stehen unter den Ausflugszielen.",
      },
      {
        question: "Wie viele Gäste können übernachten?",
        answer:
          "Bis zu 12 Personen. Das Haus ist in zwei Wohnungen geteilt: vier Schlafzimmer und zwei Badezimmer im ersten Stock sowie zwei Schlafzimmer, ein Badezimmer und ein zusätzliches WC im unteren Geschoss.",
      },
      {
        question: "Was kostet die Villa?",
        answer:
          "Ab 190 EUR pro Nacht, je nach Saison, Aufenthaltsdauer und Gästezahl. Der Mindestaufenthalt beträgt 2 Nächte. Die Preisliste nennt, was enthalten ist, und die Buchungsbedingungen.",
      },
      {
        question: "Wie buche ich, und sind Haustiere erlaubt?",
        answer:
          "Senden Sie eine Anfrage über das Kontaktformular oder an houseluciainfo@gmail.com. Zur Sicherung der Reservierung werden 30 % im Voraus und der Rest bei Ankunft gezahlt. Check-in ab 16 Uhr, Check-out bis 10 Uhr. Haustiere sind nicht erlaubt.",
      },
    ],
  },
  hr: {
    heading: "Pitanja prije upita",
    items: [
      {
        question: "Gdje se nalazi House Lucia?",
        answer:
          "House Lucia je na adresi Antonio Smareglia 50, 52100 Vodnjan, Istra, Hrvatska. More i plaža udaljeni su oko 7 km, a zračna luka Pula 17,9 km.",
      },
      {
        question: "Je li ovo vila s bazenom blizu Pule i Brijuna?",
        answer:
          "Da. Kuća ima privatni bazen, jacuzzi i saunu, a terasa gleda prema Brijunskim otocima. Pula s rimskom arenom i akvarijem udaljena je kratkom vožnjom. Nacionalni park Brijuni, Aquacolors i Istralandia navedeni su među mjestima za posjet.",
      },
      {
        question: "Koliko gostiju može boraviti?",
        answer:
          "Do 12 osoba. Kuća je podijeljena na dva stana: četiri spavaće sobe i dvije kupaonice na prvom katu te dvije spavaće sobe, kupaonica i dodatni WC u prizemlju.",
      },
      {
        question: "Koja je cijena?",
        answer:
          "Od 190 EUR po noći, ovisno o sezoni, duljini boravka i broju gostiju. Minimalan boravak je 2 noći. Cjenik opisuje što je uključeno i uvjete rezervacije.",
      },
      {
        question: "Kako rezervirati i jesu li kućni ljubimci dozvoljeni?",
        answer:
          "Pošaljite upit putem obrasca ili na houseluciainfo@gmail.com. Za potvrdu rezervacije plaća se 30% unaprijed, a ostatak po dolasku. Prijava je od 16 sati, odjava do 10 sati. Kućni ljubimci nisu dozvoljeni.",
      },
    ],
  },
  it: {
    heading: "Domande prima della richiesta",
    items: [
      {
        question: "Dove si trova House Lucia?",
        answer:
          "House Lucia si trova in Antonio Smareglia 50, 52100 Vodnjan, Istria, Croazia. Il mare e la spiaggia distano circa 7 km e l'aeroporto di Pola 17,9 km.",
      },
      {
        question: "È una villa con piscina vicino a Pola e alle Brioni?",
        answer:
          "Sì. La casa ha una piscina privata, una jacuzzi e una sauna, e la terrazza guarda verso le isole Brioni. Pola, con l'anfiteatro romano e l'acquario, è a un breve tragitto. Il Parco Nazionale delle Brioni, Aquacolors e Istralandia sono tra i luoghi da visitare.",
      },
      {
        question: "Quanti ospiti può accogliere?",
        answer:
          "Fino a 12 persone. La casa è divisa in due appartamenti: quattro camere e due bagni al primo piano, e due camere, un bagno e un WC in più al piano inferiore.",
      },
      {
        question: "Qual è il prezzo?",
        answer:
          "Da 190 EUR a notte, secondo la stagione, la durata del soggiorno e il numero di ospiti. Il soggiorno minimo è di 2 notti. Il listino indica cosa è incluso e le condizioni di prenotazione.",
      },
      {
        question: "Come si prenota e sono ammessi gli animali?",
        answer:
          "Invia una richiesta con il modulo di contatto o a houseluciainfo@gmail.com. Per confermare la prenotazione si paga il 30% in anticipo e il resto all'arrivo. Il check-in è dalle 16 e il check-out entro le 10. Gli animali non sono ammessi.",
      },
    ],
  },
};

const uiCopy: Record<
  Locale,
  {
    skip: string;
    faqIntro: string;
    exploreLabel: string;
    explore: { href: string; label: string }[];
    photoIntro: string;
    inquiryBook: string;
    inquiryEmail: string;
    home: string;
  }
> = {
  en: {
    skip: "Skip to content",
    faqIntro:
      "Practical details for a holiday house with a pool in Vodnjan, Istria.",
    exploreLabel: "Explore House Lucia",
    explore: [
      { href: "/house-lucia", label: "The villa" },
      { href: "/pricelist", label: "Prices from 190 EUR" },
      { href: "/photogallery", label: "Photos" },
      { href: "/surroundings", label: "Vodnjan, Pula and Brijuni" },
      { href: "/contact", label: "Send an inquiry" },
    ],
    photoIntro:
      "Photos of the pool, jacuzzi, interiors and garden at House Lucia, a holiday villa in Vodnjan near Pula and the Brijuni Islands.",
    inquiryBook: "Send inquiry",
    inquiryEmail: "Email",
    home: "Home",
  },
  de: {
    skip: "Zum Inhalt springen",
    faqIntro:
      "Praktische Angaben zur Ferienvilla mit Pool in Vodnjan, Istrien.",
    exploreLabel: "House Lucia entdecken",
    explore: [
      { href: "/house-lucia", label: "Die Villa" },
      { href: "/pricelist", label: "Preise ab 190 EUR" },
      { href: "/photogallery", label: "Fotos" },
      { href: "/surroundings", label: "Vodnjan, Pula und Brijuni" },
      { href: "/contact", label: "Anfrage senden" },
    ],
    photoIntro:
      "Fotos von Pool, Jacuzzi, Innenräumen und Garten von House Lucia, einer Ferienvilla in Vodnjan nahe Pula und den Brijuni-Inseln.",
    inquiryBook: "Anfrage senden",
    inquiryEmail: "E-Mail",
    home: "Start",
  },
  hr: {
    skip: "Preskoči na sadržaj",
    faqIntro: "Praktični podaci o kući za odmor s bazenom u Vodnjanu, Istra.",
    exploreLabel: "Istražite House Lucia",
    explore: [
      { href: "/house-lucia", label: "Vila" },
      { href: "/pricelist", label: "Cijene od 190 EUR" },
      { href: "/photogallery", label: "Fotografije" },
      { href: "/surroundings", label: "Vodnjan, Pula i Brijuni" },
      { href: "/contact", label: "Pošaljite upit" },
    ],
    photoIntro:
      "Fotografije bazena, jacuzzija, interijera i vrta House Lucia, kuće za odmor u Vodnjanu blizu Pule i Brijunskih otoka.",
    inquiryBook: "Pošaljite upit",
    inquiryEmail: "E-pošta",
    home: "Početna",
  },
  it: {
    skip: "Vai al contenuto",
    faqIntro:
      "Informazioni pratiche sulla villa con piscina a Vodnjan, in Istria.",
    exploreLabel: "Scopri House Lucia",
    explore: [
      { href: "/house-lucia", label: "La villa" },
      { href: "/pricelist", label: "Prezzi da 190 EUR" },
      { href: "/photogallery", label: "Foto" },
      { href: "/surroundings", label: "Vodnjan, Pola e Brioni" },
      { href: "/contact", label: "Invia una richiesta" },
    ],
    photoIntro:
      "Foto della piscina, della jacuzzi, degli interni e del giardino di House Lucia, villa a Vodnjan vicino a Pola e alle isole Brioni.",
    inquiryBook: "Invia richiesta",
    inquiryEmail: "Email",
    home: "Home",
  },
};

export const publicPages: SeoPage[] = [
  "home",
  "house",
  "pricelist",
  "photogallery",
  "surroundings",
  "events",
  "contact",
];

export function normalizeLocale(locale: string): Locale {
  return (locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : "en";
}

export function pagePath(page: SeoPage) {
  return paths[page];
}

export function pageUrl(locale: string, page: SeoPage) {
  return `${siteUrl}/${normalizeLocale(locale)}${paths[page]}`;
}

export async function pageMetadata(locale: string, page: SeoPage): Promise<Metadata> {
  const lang = normalizeLocale(locale);
  let { title, description } = copy[lang][page];
  try {
    const messages = (await getMessages()) as {
      Seo?: Record<string, { title?: string; description?: string }>;
    };
    const seo = messages?.Seo?.[page];
    if (seo?.title) title = seo.title;
    if (seo?.description) description = seo.description;
  } catch {
    // Static copy stays in place when the CMS or the request context is unavailable.
  }
  const canonical = pageUrl(lang, page);
  const languages: Record<string, string> = {};
  for (const item of locales) languages[item] = pageUrl(item, page);
  languages["x-default"] = pageUrl("en", page);
  const image =
    page === "events"
      ? `${siteUrl}${eventsOgImage.path}`
      : `${siteUrl}${ogImagePath}`;
  const imageMeta =
    page === "events"
      ? {
          width: eventsOgImage.width,
          height: eventsOgImage.height,
          alt: eventsOgImage.alt[lang],
        }
      : {
          width: 1440,
          height: 958,
          alt: "House Lucia, holiday villa with pool in Vodnjan, Istria",
        };

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      url: canonical,
      siteName: "House Lucia",
      title,
      description,
      images: [
        {
          url: image,
          width: imageMeta.width,
          height: imageMeta.height,
          alt: imageMeta.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function ui(locale: string) {
  return uiCopy[normalizeLocale(locale)];
}

export function getFaq(locale: string) {
  return faqCopy[normalizeLocale(locale)];
}

export function crumbLabel(locale: string, page: SeoPage) {
  return copy[normalizeLocale(locale)][page].crumb;
}

export function staticPageCopy(locale: string) {
  return copy[normalizeLocale(locale)];
}

export function staticFaqCopy(locale: string) {
  return faqCopy[normalizeLocale(locale)];
}

export function staticUiCopy(locale: string) {
  return uiCopy[normalizeLocale(locale)];
}

const amenities = [
  "Private pool",
  "Jacuzzi",
  "Sauna",
  "Barbecue",
  "Free Wi-Fi",
  "Free parking on premises",
  "Air conditioning",
  "Bikes",
  "PlayStation",
  "Trampoline",
];

export function lodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LodgingBusiness", "VacationRental"],
        "@id": `${siteUrl}/#house`,
        name: "House Lucia",
        description:
          "Holiday villa with a private pool, jacuzzi and sauna in Vodnjan, Istria, near Pula and the Brijuni Islands. Two apartments, six bedrooms, up to 12 guests. From 190 EUR per night.",
        url: siteUrl,
        image: `${siteUrl}${ogImagePath}`,
        email: "houseluciainfo@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Antonio Smareglia 50",
          addressLocality: "Vodnjan",
          postalCode: "52100",
          addressRegion: "Istria",
          addressCountry: "HR",
        },
        numberOfRooms: 6,
        occupancy: {
          "@type": "QuantitativeValue",
          maxValue: 12,
          unitText: "guests",
        },
        amenityFeature: amenities.map((name) => ({
          "@type": "LocationFeatureSpecification",
          name,
          value: true,
        })),
        petsAllowed: false,
        smokingAllowed: false,
        checkinTime: "16:00",
        checkoutTime: "10:00",
        currenciesAccepted: "EUR",
        priceRange: "€190+",
        makesOffer: {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: "190",
          url: pageUrl("en", "pricelist"),
          description: "From 190 EUR per night, depending on the season",
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(
  locale: string,
  page: SeoPage,
  names?: { home?: string; current?: string }
) {
  const lang = normalizeLocale(locale);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: names?.home || uiCopy[lang].home,
        item: pageUrl(lang, "home"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: names?.current || copy[lang][page].crumb,
        item: pageUrl(lang, page),
      },
    ],
  };
}

export function faqJsonLd(locale: string) {
  const faq = getFaq(locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function pageFromPathname(pathname: string): SeoPage {
  if (pathname.includes("/house-lucia")) return "house";
  if (pathname.includes("/pricelist")) return "pricelist";
  if (pathname.includes("/photogallery")) return "photogallery";
  if (pathname.includes("/surroundings")) return "surroundings";
  if (pathname.includes("/events")) return "events";
  if (pathname.includes("/contact")) return "contact";
  return "home";
}
