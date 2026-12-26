/** Canonical site URL for metadata, sitemap, and JSON-LD */
export const SITE_URL = "https://www.karvio.ch";

export const business = {
  name: "Karvio",
  legalName: "Karvio",
  description:
    "Persönliche IT-Hilfe, Karriereberatung und Bewerbungsservice in Winterthur und der Schweiz.",
  email: "info@karvio.ch",
  telephone: "+41783130013",
  telephoneDisplay: "078 313 00 13",
  address: {
    addressLocality: "Winterthur",
    postalCode: "8400",
    addressRegion: "ZH",
    addressCountry: "CH",
  },
  /** Approximate centre Winterthur for LocalBusiness / geo */
  geo: {
    latitude: 47.4997,
    longitude: 8.7378,
  },
  openingHours: ["Mo-Fr 18:00-21:00", "Sa 09:00-18:00"],
  bookingUrl: "https://calendly.com/abrham-habtom/30min",
  founder: {
    name: "Abrham Habtom",
    jobTitle: "Gründer & IT-Spezialist",
    imagePath: "/team-abraham.png",
  },
} as const;
