import { BRANDS } from "@/data/brands";
import { COUNTRIES } from "@/data/countries";
import { FILMS } from "@/data/films";
import { GUIDES } from "@/data/guides";
import { MODELS } from "@/data/models";
import { BIKE_TYPES, type BikeType, type Brand, type Model } from "@/data/types";

export const TYPE_LABEL: Record<BikeType, string> = {
  cruiser: "크루저",
  sport: "스포츠",
  naked: "네이키드",
  adventure: "어드벤처",
  classic: "클래식",
  touring: "투어링",
  scooter: "스쿠터",
  offroad: "오프로드",
};

export function typeLabel(type: BikeType) {
  return TYPE_LABEL[type];
}

export function brandBySlug(slug: string) {
  return BRANDS.find((brand) => brand.slug === slug);
}

export function modelBySlug(slug: string) {
  return MODELS.find((model) => model.slug === slug);
}

export function modelsByBrand(slug: string) {
  return MODELS.filter((model) => model.brand === slug);
}

export function modelsByType(type: BikeType) {
  return MODELS.filter((model) => model.type === type);
}

export function filmBySlug(slug: string) {
  return FILMS.find((film) => film.slug === slug);
}

export function guideBySlug(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function relatedModels(model: Model, count = 3) {
  return MODELS.filter((item) => item.brand === model.brand && item.slug !== model.slug).slice(0, count);
}

export function brandHero(brand: Brand) {
  return modelsByBrand(brand.slug)[0];
}

export { BRANDS, COUNTRIES, FILMS, GUIDES, MODELS, BIKE_TYPES };
