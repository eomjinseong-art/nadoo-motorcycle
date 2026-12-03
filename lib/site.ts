export const SITE_NAME = "나두모터사이클";
export const SITE_NAME_EN = "Nadoo Motorcycle";
export const SITE_MARK = "나";
export const SITE_TAGLINE = "브랜드별 오토바이, 쉬운 제원과 사진";
export const SITE_SUB =
  "크루저·스포츠·네이키드·어드벤처·클래식·투어링을 나눠 적고, 영화에 나온 바이크는 그 장면과 모델로 연결합니다.";
export const BRAND_LINE = "나두 — 나의 모든 일상을 AI와 함께";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nadoo-motorcycle.vercel.app";

export const COUPANG_URL = "https://link.coupang.com/a/hsdzLh1vB6";

export const AUTOPIX_URL = "https://car-parts-cpang.vercel.app";
export const HUB_URL = "https://tinalinkeom.vercel.app";

export const DISCLAIMER =
  "나두모터사이클은 모터사이클을 좋아하는 사람이 만든 비공식 안내입니다. 제조사·영화사와 관계가 없고, 브랜드와 영화 제목은 각 권리자의 것입니다. 제원은 표기한 연식의 제조사 발표나 공개된 정리를 옮긴 것이며, 연식·옵션·나라에 따라 달라집니다.";

export type CarSite = {
  id: string;
  label: string;
  href: string;
  blurb: string;
};

export const CAR_SITES: CarSite[] = [
  {
    id: "ff",
    label: "분노의 질주",
    href: "https://ff-archive.vercel.app",
    blurb: "패밀리의 차와 영화 속 차량",
  },
  {
    id: "bond",
    label: "007 본드",
    href: "https://bond-archive-two.vercel.app",
    blurb: "본드카 아카이브",
  },
  {
    id: "mi",
    label: "미션 임파서블",
    href: "https://mi-archive.vercel.app",
    blurb: "IMF 추격 차량",
  },
  {
    id: "british",
    label: "브리티시 모터스",
    href: "https://british-motors.vercel.app",
    blurb: "영국차 브랜드와 모델",
  },
  {
    id: "usa",
    label: "미국차",
    href: "https://usa-motors.vercel.app",
    blurb: "미국차 컬렉션",
  },
  {
    id: "gt",
    label: "그란 투리스모",
    href: "https://granturismo-archive.vercel.app",
    blurb: "영화 속 GT와 실차",
  },
  {
    id: "rush",
    label: "러쉬",
    href: "https://rush-archive.vercel.app",
    blurb: "1976 F1 라이벌",
  },
  {
    id: "autopix",
    label: "오토픽스",
    href: AUTOPIX_URL,
    blurb: "자동차 용품",
  },
];

export const YOUTUBE_TRAFFIC_TAGLINE =
  "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

export type TrafficLight = {
  id: string;
  label: string;
  href: string;
  role: "primary" | "chip";
};

/** Own-site cross promo. This archive is vehicle-related, so the car light leads. */
export const YOUTUBE_TRAFFIC: TrafficLight[] = [
  {
    id: "car",
    label: "🚦 자동차 유튜브 신호등",
    href: "https://nadoo-traffic-car.vercel.app",
    role: "primary",
  },
  {
    id: "ai",
    label: "AI툴 신호등",
    href: "https://nadoo-traffic-ai.vercel.app",
    role: "chip",
  },
  {
    id: "it",
    label: "IT리뷰 신호등",
    href: "https://nadoo-traffic-it.vercel.app",
    role: "chip",
  },
  {
    id: "realestate",
    label: "부동산",
    href: "https://nadoo-traffic-realestate.vercel.app",
    role: "chip",
  },
  {
    id: "coin",
    label: "코인",
    href: "https://nadoo-traffic-coin.vercel.app",
    role: "chip",
  },
];

export const NAV = [
  { href: "/brands", label: "브랜드" },
  { href: "/countries", label: "나라" },
  { href: "/models", label: "모델" },
  { href: "/types", label: "종류" },
  { href: "/beginner", label: "입문" },
  { href: "/films", label: "영화" },
  { href: "/cars", label: "자동차" },
] as const;

export type NetworkMedium = "header" | "footer" | "home" | "cta";

export function withUtm(base: string, medium: NetworkMedium, campaign = "car-network") {
  const url = new URL(base);
  url.searchParams.set("utm_source", "nadoo-motorcycle");
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

export function carSiteUrl(site: CarSite, medium: NetworkMedium) {
  return withUtm(site.href, medium, site.id === "autopix" ? "autopix" : "car-network");
}

export function autopixCta(content?: string) {
  const url = new URL(AUTOPIX_URL);
  url.searchParams.set("utm_source", "nadoo-motorcycle");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_campaign", "car-site");
  if (content) url.searchParams.set("utm_content", content);
  return url.toString();
}
