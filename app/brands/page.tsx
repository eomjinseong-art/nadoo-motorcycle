import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { BRANDS, modelsByBrand } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "브랜드",
  description: "할리데이비슨부터 MV 아구스타까지, 나두모터사이클의 브랜드 역사와 성격.",
  path: "/brands",
});

export default function BrandsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "브랜드" }]} />
      <h1 className="font-serif text-4xl">브랜드</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        각 브랜드는 역사, 성격, 그리고 종류별 라인업으로 나눕니다. 숫자는 모델 페이지의 제원표에 있습니다.
      </p>
      <MidAds seed="brands" count={1} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {BRANDS.map((brand) => (
          <li key={brand.slug}>
            <Link href={`/brands/${brand.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
              <span className="text-xs text-copper">
                {brand.country} · {brand.founded} · 모델 {modelsByBrand(brand.slug).length}
              </span>
              <span className="mt-1 block font-serif text-2xl">{brand.nameKo}</span>
              <span className="text-sm text-muted">{brand.nameEn}</span>
              <span className="mt-2 block text-sm leading-6">{brand.character}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
