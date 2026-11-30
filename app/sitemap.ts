import type { MetadataRoute } from "next";
import { BRANDS, COUNTRIES, FILMS, GUIDES, MODELS } from "@/data/catalog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "/",
    "/brands",
    "/models",
    "/types",
    "/beginner",
    "/films",
    "/cars",
    "/countries",
    "/credits",
    ...COUNTRIES.map((country) => `/countries/${country.slug}`),
    ...BRANDS.map((brand) => `/brands/${brand.slug}`),
    ...MODELS.map((model) => `/models/${model.slug}`),
    ...GUIDES.map((guide) => `/types/${guide.slug}`),
    ...FILMS.map((film) => `/films/${film.slug}`),
  ];
  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
