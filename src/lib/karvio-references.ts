export type KarvioReference = {
  name: string;
  url: string;
  image: string;
  imageAlt: string;
  description: string;
};

/** Slug of the service page that shows the references. */
export const REFERENCES_SERVICE_SLUG = "webdesign-website-seo-schweiz";

export const karvioReferences: KarvioReference[] = [
  {
    name: "Shalom Taxi, Zürcher Oberland",
    url: "https://shalomtaxi.ch",
    image: "/referenzen/shalom-taxi.webp",
    imageAlt: "Website von Shalom Taxi auf Laptop und Handy",
    description:
      "Website für einen Taxifahrer aus Bubikon: eigenes Design mit fahrenden Taxis, Tag- und Nachtansicht und Fahrtanfrage direkt per WhatsApp. Dazu Logo-Farben, Visitenkarte und SEO-Grundlagen.",
  },
  {
    name: "GW Transport, Winterthur",
    url: "https://gwtransport.ch",
    image: "/referenzen/gw-transport.webp",
    imageAlt: "Website von GW Transport auf Laptop und Handy",
    description:
      "Ein Auftritt für zwei Angebote: Taxi für Privatkunden und Kurierfahrten für Logistikpartner in Winterthur. Klar getrennte Bereiche, schnelle Kontaktwege und Texte für die lokale Suche.",
  },
];
