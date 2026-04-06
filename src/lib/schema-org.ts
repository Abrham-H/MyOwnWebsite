import { karvioServices } from "@/lib/karvio-services";
import { SITE_URL, business } from "@/lib/site-config";

const CTX = "https://schema.org";

const businessId = `${SITE_URL}/#business`;
const founderId = `${SITE_URL}/#founder`;

export function getRootJsonLdGraph() {
  const founderImage = `${SITE_URL}${business.founder.imagePath}`;

  const organization: Record<string, unknown> = {
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": businessId,
    name: business.name,
    description: business.description,
    url: SITE_URL,
    email: business.email,
    telephone: business.telephone,
    image: founderImage,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.addressLocality,
      postalCode: business.address.postalCode,
      addressRegion: business.address.addressRegion,
      addressCountry: business.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Winterthur" },
      { "@type": "Country", name: "CH" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "18:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "18:00",
      },
    ],
    founder: { "@id": founderId },
    makesOffer: {
      "@type": "Offer",
      name: "Kostenloses Erstgespräch (30 Min.)",
      description: "Unverbindlich – online oder vor Ort in der Region Winterthur.",
      price: 0,
      priceCurrency: "CHF",
      availability: "https://schema.org/InStock",
      url: business.bookingUrl,
    },
  };

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": founderId,
    name: business.founder.name,
    jobTitle: business.founder.jobTitle,
    image: founderImage,
    worksFor: { "@id": businessId },
    url: `${SITE_URL}/#about`,
  };

  const services: Record<string, unknown>[] = karvioServices.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/leistungen/${service.slug}#service`,
    name: service.title,
    description: service.subtitle,
    provider: { "@id": businessId },
    areaServed: { "@type": "Country", name: "CH" },
    serviceType: service.title,
    url: `${SITE_URL}/leistungen/${service.slug}`,
    offers: {
      "@type": "Offer",
      name: `${service.title}`,
      description: "Umfang und Honorar werden im Erstgespräch geklärt.",
      url: business.bookingUrl,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "CHF",
        name: "Nach Aufwand",
      },
    },
  }));

  /**
   * AggregateOffer: summarizes multiple service offers (pricing clarity without inventing CHF amounts).
   * Erstgespräch = 0 CHF; Mandate = individual quotes.
   */
  const aggregateOffer: Record<string, unknown> = {
    "@type": "AggregateOffer",
    "@id": `${SITE_URL}/#aggregate-offers`,
    name: "Karvio Leistungen – Übersicht",
    description:
      "Kostenloses Erstgespräch; weitere Leistungen (IT Support, Karriereberatung, Bewerbung, Lehrstellenbegleitung, digitale Kompetenz) nach Vereinbarung in CHF.",
    priceCurrency: "CHF",
    lowPrice: 0,
    offerCount: karvioServices.length + 1,
    offers: [
      {
        "@type": "Offer",
        name: "Erstgespräch",
        price: 0,
        priceCurrency: "CHF",
        url: business.bookingUrl,
      },
      ...karvioServices.map((s) => ({
        "@type": "Offer",
        name: s.title,
        url: `${SITE_URL}/leistungen/${s.slug}`,
      })),
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: business.name,
    publisher: { "@id": businessId },
    inLanguage: "de-CH",
  };

  return {
    "@context": CTX,
    "@graph": [organization, person, aggregateOffer, website, ...services],
  };
}

export const homeFaqItems = [
  {
    q: "Für wen ist Karvio geeignet?",
    a: "Für Jugendliche und Eltern bei der Berufswahl, für Stellensuchende und Quereinsteiger bei Bewerbungen, für Privatpersonen mit IT-Fragen sowie für kleine Betriebe, die pragmatische Unterstützung brauchen.",
  },
  {
    q: "Arbeiten Sie nur in Winterthur?",
    a: "Schwerpunkt ist Winterthur und Umgebung; Beratung ist auch über die ganze Schweiz per Video oder Telefon möglich.",
  },
  {
    q: "Wie läuft das Erstgespräch ab?",
    a: "Das kostenlose Erstgespräch dauert etwa 30 Minuten. Wir klären Ihr Anliegen und die nächsten Schritte – unverbindlich.",
  },
  {
    q: "Wie schnell erhalte ich eine Antwort?",
    a: "In der Regel innerhalb von 24 Stunden auf Ihre Kontaktaufnahme.",
  },
] as const;

export function getHomePageJsonLd() {
  const faq: Record<string, unknown> = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: homeFaqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumb: Record<string, unknown> = {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };

  return {
    "@context": CTX,
    "@graph": [faq, breadcrumb],
  };
}

/**
 * Wenn echte Kundenbewertungen vorliegen: `AggregateRating` auf `LocalBusiness` ergänzen
 * (reviewCount, ratingValue aus verifizierbaren Quellen – keine erfundenen Sterne).
 */

export function getLeistungJsonLd(slug: string, title: string) {
  const url = `${SITE_URL}/leistungen/${slug}`;
  return {
    "@context": CTX,
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Leistungen",
            item: `${SITE_URL}/leistungen`,
          },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
}
