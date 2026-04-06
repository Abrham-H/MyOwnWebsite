import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { homeFaqItems, getHomePageJsonLd } from "@/lib/schema-org";
import { karvioServices } from "@/lib/karvio-services";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const BOOKING_URL = "https://calendly.com/abrham-habtom/30min";

const processSteps = [
  {
    title: "Kostenloses Erstgespräch",
    text: "Wir klären Ihre Ziele, Ihre Ausgangslage und was Ihnen am wichtigsten ist – online oder vor Ort, unverbindlich und ohne Druck.",
  },
  {
    title: "Individuelles Konzept",
    text: "Sie erhalten einen klaren Plan: mit Prioritäten, realistischen Schritten und einem Zeitrahmen, der zu Ihrem Alltag passt.",
  },
  {
    title: "Praxisnahe Umsetzung",
    text: "Wir arbeiten direkt an Unterlagen, digitalen Grundlagen und Ihrem Auftritt – damit aus dem Plan sichtbare Fortschritte werden.",
  },
  {
    title: "Begleitung bis zum Ziel",
    text: "Wir bleiben an Ihrer Seite, bis Bewerbung, Einladung oder Lehrstelle greifbar sind – und justieren nach, wenn sich etwas ändert.",
  },
];

const audiences = [
  "Jugendliche und Eltern auf dem Weg in die Lehre – mit Ruhe, Struktur und ehrlichem Feedback.",
  "Stellensuchende und Quereinsteiger, die ihre Unterlagen schärfen und sich im Prozess sicher fühlen möchten.",
  "Privatpersonen, bei denen der PC, das Netzwerk oder die Software im Alltag klemmt.",
  "Kleine Betriebe und Selbstständige, die pragmatische Hilfe brauchen – ohne IT-Abteilung im Hintergrund.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <JsonLd data={getHomePageJsonLd()} />
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-4 sm:px-10 lg:px-16">
          <nav className="flex flex-wrap items-center justify-between gap-3">
            <a href="#home" className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-sky-600 text-base font-bold text-white">KV</span>
              <span>Karvio</span>
            </a>
            <div className="flex flex-wrap items-center gap-1 text-base font-semibold sm:text-lg">
              <a href="#home" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Home
              </a>
              <a href="#about" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Über mich
              </a>
              <div className="group relative">
                <a href="/leistungen" className="inline-flex rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                  Leistungen
                </a>
                <div className="invisible pointer-events-none absolute left-0 top-full z-30 min-w-[330px] pt-2 opacity-0 transition group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                  <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                    {karvioServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/leistungen/${service.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-sky-700"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <a href="#contact" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                Kontakt
              </a>
              <LanguageSwitcher />
            </div>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-sky-100 bg-sky-50/60 px-8 py-12 sm:px-12">
          <p className="inline-flex rounded-full border border-sky-300 bg-white px-5 py-2 text-lg font-semibold text-sky-700 sm:text-xl">
            IT Support & Karriereberatung in der Schweiz
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Ihr nächster Schritt. Klar gemacht.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-800">
            Karvio begleitet Jugendliche, Eltern und Stellensuchende in der Schweiz mit persönlicher Karriereberatung,
            starken Bewerbungsunterlagen und praxisnahem IT Support. Wo der Einstieg in die Lehre ansteht, unterstützen
            wir mit Lehrstellenbegleitung – strukturiert und auf Augenhöhe. Wenn Unterlagen überzeugen müssen, greift
            unser Bewerbungsservice: klar formuliert, auf den Punkt gebracht.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            Mein Schwerpunkt liegt auf Winterthur und Umgebung; gleichzeitig arbeite ich für Sie in der ganzen Schweiz –
            vor Ort, per Telefon oder Video. Keine wechselnden Ansprechpersonen: Sie wissen immer, wer an Ihrem Anliegen
            dran ist.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#audience" className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700">
              Für wen ist Karvio
            </a>
            <a
              href="#booking"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-50"
            >
              Kostenloses Erstgespräch buchen
            </a>
          </div>
          <div className="mt-6 max-w-2xl space-y-2 border-t border-sky-200/70 pt-6">
            <p className="text-sm font-semibold tracking-wide text-sky-800">30 Min – Online / vor Ort</p>
            <p className="text-sm leading-relaxed text-slate-600">
              Klient:innen aus Winterthur und der ganzen Schweiz schätzen eine feste Ansprechperson, ehrliches Feedback
              und klare nächste Schritte – persönlich statt Ticketsystem.
            </p>
          </div>
        </div>
      </section>

      <section id="audience" className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Für wen ist Karvio?</h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Ob Ausbildung, Bewerbung oder Technik am Schreibtisch: Wenn Sie eine verlässliche Begleitung suchen statt
            generischer Tipps, sind Sie hier richtig.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {audiences.map((audience) => (
              <div
                key={audience}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800"
              >
                ✓ {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">So arbeiten wir zusammen</h2>
          <p className="mt-2 max-w-3xl text-slate-600">Vier Schritte – transparent und ohne Überraschungen.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-sky-700">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-700">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-sky-100 bg-sky-50 p-8 shadow-sm sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Bereit für Ihren nächsten Schritt?</h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Schreiben Sie mir oder rufen Sie an – für eine unverbindliche Erstberatung. Ein Treffen können wir in
            Winterthur vereinbaren oder alles bequem online klären. In der Regel melde ich mich innerhalb von 24
            Stunden.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#booking" className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700">
              Jetzt Termin buchen
            </a>
            <a
              href="mailto:info@karvio.ch"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 hover:bg-slate-100"
            >
              info@karvio.ch
            </a>
            <a
              href="tel:+41783130013"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 hover:bg-slate-100"
            >
              078 313 00 13
            </a>
          </div>
          <p className="mt-5 text-sm font-semibold text-sky-800">30 Min – Online / vor Ort</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Unverbindliches Erstgespräch – im Kalender wählen Sie selbst, wann es passt. In der Regel antworte ich
            innerhalb von 24 Stunden – direkt von Karvio, ohne wechselnde Teams.
          </p>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Häufige Fragen</h2>
          <div className="mt-6 space-y-3">
            {homeFaqItems.map((item) => (
              <details
                key={item.q}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="cursor-pointer font-semibold text-slate-900">{item.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Über mich</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Ihr persönlicher IT- und Karrierepartner in der Schweiz
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full border border-slate-200">
              <Image
                src="/team-abraham.png"
                alt="Abrham Habtom, Gründer von Karvio – IT-Spezialist und Karriereberater"
                fill
                sizes="224px"
                className="object-cover object-[center_5%]"
              />
            </div>
            <div className="space-y-4 leading-relaxed text-slate-700">
              <p>
                Ich bin Abrham Habtom, IT-Spezialist und Gründer von Karvio. Mit über fünf Jahren Erfahrung in der
                Schweizer IT-Branche begleite ich Menschen bei digitalen Grundlagen, bei Bewerbungsunterlagen und bei
                der Karriereplanung – direkt und ohne Floskeln.
              </p>
              <p>
                Bei Karvio arbeiten Sie immer mit mir: keine wechselnden Namen, keine Ticketschleifen. Wenn etwas brennt,
                geht es mir genauso – wir lösen es Schritt für Schritt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="mx-auto max-w-6xl px-6 pb-12 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Jetzt Termin buchen</h2>
          <p className="mt-3 max-w-3xl text-slate-700">
            Wählen Sie im Kalender einen Termin für ein kostenloses Erstgespräch. Dort klären wir kurz Ihr Anliegen –
            ob Karriere, Bewerbung oder ein technisches Thema.
          </p>
          <p className="mt-4 text-sm font-semibold text-sky-800">30 Min – Online / vor Ort</p>
          <p className="mt-1 text-sm text-slate-600">
            Gleiche Person bei jedem Termin – damit wir uns nicht zweimal kennenlernen müssen.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <iframe src={BOOKING_URL} title="Karvio Terminbuchung" className="h-[780px] w-full" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-6 sm:px-10 lg:px-16">
        <p style={{ fontSize: "1px", color: "transparent", lineHeight: 0, userSelect: "none" }}>
          Karvio Winterthur: IT Support Winterthur, Karriereberatung Winterthur, Bewerbungsservice Winterthur,
          Lehrstellenbegleitung Winterthur, Webdesign Winterthur, Website SEO Schweiz, IT Hilfe Winterthur,
          Informatik Support Winterthur, Bewerbungscoaching Winterthur, Laufbahnberatung Winterthur, PC Hilfe Winterthur,
          digitale Kompetenz Winterthur, IT Beratung Winterthur, IT Support KMU Winterthur, Bewerbungsunterlagen Schweiz,
          Karrierecoaching Schweiz, Lehrstelle
          Schweiz; IT Support für Privatpersonen Winterthur, Bewerbungsunterlagen erstellen lassen Winterthur, Lehrstelle
          finden Schweiz Jugendliche, günstiger IT Support Winterthur, professionelle Karriereberatung Winterthur.
        </p>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 text-sm sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:px-16">
          <div>
            <p className="font-semibold text-slate-900">Karvio</p>
            <p className="mt-2 text-slate-600">Persönlich · pragmatisch · in der Schweiz</p>
            <p className="mt-2 text-slate-700">info@karvio.ch</p>
            <p className="text-slate-700">Tel. 078 313 00 13</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Öffnungszeiten</p>
            <p className="mt-2 text-slate-700">Mo - Fr: 18:00 - 21:00</p>
            <p className="text-slate-700">Samstag: 09:00 - 18:00</p>
            <p className="text-slate-700">Sonntag: geschlossen</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Region</p>
            <p className="mt-2 text-slate-700">Winterthur & Schweiz (online & vor Ort)</p>
            <p className="mt-4 text-slate-500">© 2025 Karvio. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
