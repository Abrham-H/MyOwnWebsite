import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ti from "@/locales/ti.json";
import { karvioServicesTi } from "@/lib/karvio-services-ti";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const t = ti as any;

function getServiceBySlug(slug: string) {
  return karvioServicesTi.find((service) => service.slug === slug);
}

export async function generateStaticParams() {
  return karvioServicesTi.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: t.serviceDetail?.notFoundTitle ?? "Leistung nicht gefunden | Karvio" };
  }

  return {
    title: `${service.title} | Karvio`,
    description: service.subtitle,
  };
}

export default async function ServiceDetailTiPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-12 sm:px-10">
        <Link
          href="/ti/leistungen"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          ← {t.serviceDetail?.backToAll ?? "← Alle Leistungen"}
        </Link>
        <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-sky-700">
          {t.serviceDetail?.label}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          {service.title}
        </h1>
        <p className="mt-4 text-lg text-slate-700">{service.subtitle}</p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-8 sm:px-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 overflow-hidden rounded-xl border border-slate-200">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="h-64 w-full object-cover"
              loading="lazy"
            />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">
            {t.serviceDetail?.receivedTitle}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">{service.intro}</p>
          <ul className="mt-5 space-y-2 text-slate-700">
            {service.points.map((point) => (
              <li key={point} className="rounded-lg bg-slate-50 px-4 py-2">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-20 sm:grid-cols-2 sm:px-10">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">
            {t.serviceDetail?.forWhoTitle}
          </h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            {service.audience.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-sky-100 bg-sky-50 p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">
            {t.serviceDetail?.resultTitle}
          </h3>
          <p className="mt-4 text-slate-700">{service.outcome}</p>
          <div className="mt-6">
            <a
              href="https://calendly.com/abrham-habtom/30min"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
            >
              {t.serviceDetail?.cta}
            </a>
            <p className="mt-2 text-xs font-medium text-sky-800">{t.serviceDetail?.ctaSubline}</p>
            <p className="mt-1 text-xs text-slate-600">{t.serviceDetail?.ctaHint}</p>
          </div>
        </article>
      </section>
    </main>
  );
}

