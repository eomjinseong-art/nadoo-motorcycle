import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { COUNTRIES, brandBySlug } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "나라별 브랜드",
  description: "미국, 이탈리아, 일본, 영국, 독일, 한국 등 나라로 보는 나두모터사이클 브랜드.",
  path: "/countries",
});

export default function CountriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "나라" }]} />
      <h1 className="font-serif text-4xl">나라별 브랜드</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        브랜드가 태어난 곳과 지금 만드는 곳이 다른 경우가 있습니다. 그럴 때는 양쪽 나라에 넣고, 카드에 짧게 적습니다.
      </p>
      <MidAds seed="countries" count={1} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {COUNTRIES.map((country) => (
          <li key={country.slug}>
            <Link href={`/countries/${country.slug}`} className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
              <span className="text-xs tracking-wide text-copper">{country.nameEn}</span>
              <span className="mt-1 block font-serif text-2xl">{country.nameKo}</span>
              <span className="mt-2 block text-sm leading-6 text-muted">{country.blurb}</span>
              <span className="mt-3 block text-sm">
                {country.brands
                  .map((item) => brandBySlug(item.slug)?.nameKo)
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
