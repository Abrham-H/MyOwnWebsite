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
  /** Optional page-specific SEO texts; without them the generic ones are used. */
  metaTitle?: string;
  metaDescription?: string;
  lead?: string;
  steps?: { title: string; text: string }[];
  faq?: { question: string; answer: string }[];
};

export const karvioServices: KarvioService[] = [
  {
    slug: "it-support-beratung-schweiz",
    title: "IT-Support Winterthur",
    subtitle:
      "PC-Hilfe und IT-Support für Privatpersonen und kleine Unternehmen in Winterthur – persönlich, verständlich, auch abends und am Samstag.",
    metaTitle: "IT-Support Winterthur: PC-Hilfe abends und samstags | Karvio",
    metaDescription:
      "PC-Hilfe und IT-Support in Winterthur für Privatpersonen und KMU. Vor Ort oder per Fernwartung, abends und am Samstag. Erstgespräch kostenlos: 078 313 00 13.",
    lead: "Der Computer ist langsam, das WLAN bricht ab oder der Drucker streikt? Karvio hilft Ihnen in Winterthur und Umgebung vor Ort oder aus der Ferne. Sie sprechen immer mit derselben Person und bekommen eine Erklärung, die Sie verstehen.",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Arbeitsplatz mit Laptop – IT-Support in Winterthur",
    intro:
      "Viele Menschen haben tagsüber keine Zeit für Computerprobleme. Darum sind wir unter der Woche abends und am Samstag für Sie da. Zuerst klären wir, was das Problem ist. Dann sagen wir Ihnen, was sich lohnt und was nicht.",
    points: [
      "Langsamen PC oder Laptop bereinigen und beschleunigen",
      "WLAN, Drucker, E-Mail und Smartphone einrichten",
      "Schutz vor Viren und Betrugsversuchen",
      "Datensicherung einrichten, damit nichts verloren geht",
      "Programme installieren und richtig einstellen",
      "Aufrüsten statt neu kaufen, wenn es sich lohnt",
      "Beratung beim Kauf eines neuen Geräts",
    ],
    steps: [
      { title: "Kurz melden", text: "Sie rufen an, schreiben oder buchen online ein kostenloses Erstgespräch von 30 Minuten." },
      { title: "Problem klären", text: "Wir schauen gemeinsam, was nicht funktioniert, und besprechen Aufwand und Kosten, bevor es losgeht." },
      { title: "Lösen und erklären", text: "Wir beheben das Problem bei Ihnen in Winterthur oder per Fernwartung und zeigen Ihnen, was gemacht wurde." },
    ],
    faq: [
      {
        question: "Kommen Sie auch zu mir nach Hause?",
        answer: "Ja, in Winterthur und Umgebung. Vieles lässt sich auch per Fernwartung lösen, dann sparen Sie sich den Termin vor Ort.",
      },
      {
        question: "Was kostet der IT-Support?",
        answer: "Das Erstgespräch ist kostenlos. Danach verrechnen wir nach Aufwand. Was es ungefähr kostet, besprechen wir, bevor wir anfangen.",
      },
      {
        question: "Wann haben Sie Zeit?",
        answer: "Montag bis Freitag am Abend ab 18 Uhr und am Samstag. In der Regel melden wir uns innerhalb von 24 Stunden.",
      },
      {
        question: "Helfen Sie auch kleinen Unternehmen?",
        answer: "Ja. Wir unterstützen Selbstständige und kleine Betriebe bei Geräten, E-Mail, WLAN und Datensicherung, einmalig oder regelmässig.",
      },
    ],
    audience: [
      "Privatpersonen, die Hilfe mit PC, Handy oder WLAN brauchen",
      "Selbstständige und kleine Unternehmen ohne eigene IT-Abteilung",
      "Alle, die sich eine geduldige und verständliche Erklärung wünschen",
    ],
    outcome: "Ihre Geräte laufen wieder, Ihre Daten sind gesichert, und Sie wissen, an wen Sie sich beim nächsten Mal wenden.",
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
