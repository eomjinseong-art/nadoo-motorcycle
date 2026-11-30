export const BIKE_TYPES = [
  "cruiser",
  "sport",
  "naked",
  "adventure",
  "classic",
  "touring",
  "scooter",
  "offroad",
] as const;

export type BikeType = (typeof BIKE_TYPES)[number];

export type Brand = {
  slug: string;
  nameKo: string;
  nameEn: string;
  country: string;
  founded: string;
  character: string;
  history: string[];
  imageQuery: string;
};

export type Model = {
  slug: string;
  brand: string;
  nameKo: string;
  nameEn: string;
  type: BikeType;
  years: string;
  specYear: string;
  summary: string;
  engine: string;
  cc: number;
  power: string;
  torque: string;
  weight: string;
  seat: string;
  fuel: string;
  topSpeed: string;
  features: string[];
  pros: string[];
  cons: string[];
  suits: string;
  fact: string;
  imageQuery: string;
};

export type FilmBike = {
  modelSlug?: string;
  nameKo: string;
  nameEn: string;
  role: string;
  note: string;
};

export type Film = {
  slug: string;
  titleKo: string;
  titleEn: string;
  year: number;
  scene: string;
  body: string[];
  bikes: FilmBike[];
  imageQuery: string;
  imageSlug: string;
};

export type TypeGuide = {
  slug: BikeType;
  nameKo: string;
  nameEn: string;
  lead: string;
  points: string[];
  watch: string[];
  examples: string[];
};

export type ImageCredit = {
  slug: string;
  src: string;
  page: string;
  author: string;
  license: string;
  title: string;
};
