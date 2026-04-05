import Link from "next/link";
import ti from "@/locales/ti.json";
import { karvioServicesTi } from "@/lib/karvio-services-ti";

const t = ti as any;

export default function ServicesOverviewTiPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-12 sm:px-10 lg:px-16">
        <Link href="/ti" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          ← {t.servicesOverview?.backToKarvio ?? "ወደ Karvio ተመለስ"}
        </Link>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
          {t.servicesOverview?.title}
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          {t.servicesOverview?.description}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10 lg:px-16">
        <div className="grid gap-6 md:grid-cols-2">
          {karvioServicesTi.map((service) => (
            <article
              key={service.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                className="h-44 w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-2 text-slate-700">{service.subtitle}</p>
                <Link
                  href={`/ti/leistungen/${service.slug}`}
                  className="mt-5 inline-flex rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  {t.servicesOverview?.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

