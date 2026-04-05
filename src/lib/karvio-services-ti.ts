import ti from "@/locales/ti.json";
import type { KarvioService } from "./karvio-services";
import { karvioServices } from "./karvio-services";

type TiService = {
  title: string;
  subtitle: string;
  imageAlt: string;
  intro: string;
  points: string[];
  audience: string[];
  outcome: string;
};

export function getTiServiceBySlug(slug: string): (KarvioService & { imageAlt: string }) | null {
  const base = karvioServices.find((service) => service.slug === slug);
  const tiService = (ti as any)?.services?.[slug] as TiService | undefined;

  if (!base || !tiService) return null;

  return {
    ...base,
    title: tiService.title,
    subtitle: tiService.subtitle,
    imageAlt: tiService.imageAlt,
    intro: tiService.intro,
    points: tiService.points,
    audience: tiService.audience,
    outcome: tiService.outcome,
  };
}

export const karvioServicesTi: KarvioService[] = karvioServices.map((service) => {
  const tiService = (ti as any)?.services?.[service.slug] as TiService | undefined;
  if (!tiService) return service;

  return {
    ...service,
    title: tiService.title,
    subtitle: tiService.subtitle,
    imageAlt: tiService.imageAlt,
    intro: tiService.intro,
    points: tiService.points,
    audience: tiService.audience,
    outcome: tiService.outcome,
  };
});

