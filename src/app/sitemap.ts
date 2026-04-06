import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { karvioServices } from "@/lib/karvio-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPaths = ["", "/leistungen", "/ti", "/ti/leistungen"];

  const deServicePaths = karvioServices.map((s) => `/leistungen/${s.slug}`);
  const tiServicePaths = karvioServices.map((s) => `/ti/leistungen/${s.slug}`);

  const all = [...staticPaths, ...deServicePaths, ...tiServicePaths];

  return all.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/leistungen") ? 0.85 : 0.75,
  }));
}
