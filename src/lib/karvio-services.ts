export type KarvioService = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  intro: string;
  points: string[];
  audience: string[];
  outcome: string;
};

export const karvioServices: KarvioService[] = [
  {
    slug: "it-support-beratung-schweiz",
    title: "IT Support & Beratung Schweiz",
    subtitle:
      "Technische Hilfe für Privatpersonen und KMU in der Schweiz – persönlich, schnell und verständlich.",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "IT-Arbeitsplatz mit Laptop – IT Support Winterthur und Hilfe für Privathaushalte und KMU",
    intro:
      "Vor Ort in Winterthur oder remote unterstützen wir Sie bei PC, WLAN und Software. Anliegen rund um IT Support Winterthur klären wir verständlich; für Betriebe bieten wir IT Support KMU Winterthur, wenn regelmässig jemand an Ihrer Seite fehlt. Privathaushalte erhalten zielgerichtete IT Hilfe Winterthur – mit klaren Diagnosen und nachvollziehbaren Schritten.",
    points: [
      "Systemreinigung und Optimierung zur Leistungsverbesserung",
      "Datenschutz und Datenverlust-Prävention",
      "Computersicherheit und Virenschutz",
      "PC- und Notebook-Service",
      "Aufrüstung und Upgrades",
      "Beratung beim Neukauf von Geräten",
      "Software-Installationen und Konfigurationen",
      "Hilfe mit E-Mail, WLAN, Smartphone, Drucker und mehr",
    ],
    audience: [
      "Privatpersonen mit technischem Unterstützungsbedarf",
      "KMU mit laufenden IT-Aufgaben",
      "Selbstständige mit Bedarf an schneller Lösung",
    ],
    outcome: "Ein stabiles, sicheres und effizient funktionierendes System für Alltag und Arbeit.",
  },
  {
    slug: "bewerbungsservice-schweiz",
    title: "Bewerbungsservice Schweiz",
    subtitle:
      "Professionelle Bewerbungsunterlagen nach Schweizer Standard – für mehr Klarheit und bessere Chancen.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Bewerbungsunterlagen auf dem Schreibtisch – Bewerbungsservice Winterthur",
    intro:
      "Wenn Sie Bewerbungsunterlagen erstellen lassen Winterthur und Umgebung möchten, strukturieren wir Lebenslauf und Begleitschreiben so, dass sie professionell wirken und zum Zielprofil passen. Bewerbungscoaching Winterthur ergänzt das Gespräch, damit Sie sich im Ablauf sicher fühlen.",
    points: [
      "Schweizer Lebenslauf (Swiss CV Standard)",
      "Motivationsschreiben mit ATS-Optimierung",
      "Interview-Training mit realistischen Szenarien",
      "Lehrstellen-Bewerbungen professionell aufbauen",
      "Karriereorientierung (EFZ, EBA, BM, Studium)",
    ],
    audience: [
      "Stellensuchende in der Schweiz",
      "Quereinsteigerinnen und Quereinsteiger",
      "Jugendliche in der Lehrstellensuche",
    ],
    outcome: "Klar strukturierte Bewerbungsunterlagen mit höherer Erfolgswahrscheinlichkeit.",
  },
  {
    slug: "lehrstellenbegleitung-schweiz",
    title: "Lehrstellenbegleitung Schweiz",
    subtitle:
      "Strukturierte Begleitung für Jugendliche und Eltern – von der Berufswahl bis zur Bewerbung.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Jugendliche im Beratungsgespräch – Lehrstellenbegleitung Winterthur und Weg zur Lehrstelle Schweiz",
    intro:
      "Mit Lehrstellenbegleitung Winterthur schaffen wir Klarheit im Schweizer Bildungssystem und beim Bewerbungsprozess. Jugendliche und Eltern erhalten einen Fahrplan, der auch dann trägt, wenn die Suche nach einer Lehrstelle in der Schweiz überwältigend wirkt.",
    points: [
      "Erklärung des Schweizer Bildungssystems",
      "Unterstützung bei Berufswahl und Entscheidungsfindung",
      "Coaching für Eltern und Jugendliche",
      "Bewerbungsstrategie über mehrere Wochen",
      "Begleitung bis zum konkreten Ergebnis",
    ],
    audience: [
      "Jugendliche vor und während der Lehrstellensuche",
      "Eltern mit Bedarf an strukturierter Orientierung",
      "Lernende mit Optimierungsbedarf im Bewerbungsprozess",
    ],
    outcome: "Mehr Klarheit, bessere Bewerbungen und konkrete Fortschritte bis zur Lehrstelle.",
  },
  {
    slug: "digitale-kompetenz-kurs-schweiz",
    title: "Digitale Kompetenz Kurs Schweiz",
    subtitle:
      "Praxisnahe digitale Grundlagen – fit für Bewerbung und Berufsalltag.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Schulung am Laptop – digitale Kompetenz Winterthur und Online-Meeting",
    intro:
      "Digitale Kompetenz Winterthur aufzubauen lohnt sich für Bewerbungen und den Arbeitsalltag: vom sicheren Umgang mit E-Mail und Cloud bis zu professionellem Auftreten in Online-Meetings. Der Fokus liegt auf Übungen, die Sie im Alltag wirklich brauchen.",
    points: [
      "Professionelle E-Mail-Erstellung und -Nutzung",
      "Ordnerstruktur und Cloud (OneDrive / Google Drive)",
      "Word, Excel und PowerPoint Grundlagen",
      "MS Teams / Zoom professionelles Verhalten",
      "LinkedIn-Profil und Jobportale optimal nutzen",
      "Cybersecurity Grundwissen für den Alltag",
    ],
    audience: [
      "Stellensuchende mit Bedarf an digitaler Sicherheit",
      "Berufseinsteigerinnen und Berufseinsteiger",
      "Personen mit Nachholbedarf in digitalen Grundlagen",
    ],
    outcome: "Sicheres Auftreten in digitalen Tools und bessere Chancen im Schweizer Arbeitsmarkt.",
  },
  {
    slug: "webdesign-website-seo-schweiz",
    title: "Webdesign & Websites mit SEO",
    subtitle:
      "Websites mit individuellem oder variantenreichem Design plus technische SEO und Kennzahlen – damit Sie online auffallen und gefunden werden.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Webdesign und Laptop – individuelle Website und SEO für KMU in der Schweiz",
    intro:
      "Ob Neustart, Relaunch oder erste Firmenwebsite: Wir planen Auftritt und Struktur so, dass Ihre Site zu Marke und Angebot passt. Verschiedene Design-Richtungen sind möglich – von klar-minimal bis ausdrucksstark. Parallel richten wir SEO-Grundlagen ein: saubere Seitenstruktur, Meta-Daten, Performance und nachvollziehbare Kennzahlen, damit Sie sehen, was wirkt.",
    points: [
      "Individuelles Layout oder wählbare Design-Varianten je nach Zielgruppe und Budget",
      "Technische SEO: Struktur, Meta-Tags, interne Verlinkung, für Sitemaps geeignete Seitenlogik",
      "Ladezeiten und Nutzererfahrung (Core Web Vitals) im Blick",
      "Content-Gliederung, damit Suchmaschinen und Besucher Ihr Angebot schnell erfassen",
      "Optional: Einrichtung von Messgrössen (z. B. Search Console, Analytics) und kurze Einweisung",
      "Wartung, Updates und Erweiterungen nach Absprache",
    ],
    audience: [
      "KMU und Selbstständige ohne eigene Web-Abteilung",
      "Vereine und lokale Betriebe mit neuem Online-Auftritt",
      "Alle, die von starren Baukästen zu mehr Kontrolle und besserer Auffindbarkeit wechseln wollen",
    ],
    outcome:
      "Eine professionelle Website, die zu Ihrer Marke passt und mit soliden SEO-Metriken messbar aufgestellt ist.",
  },
];
