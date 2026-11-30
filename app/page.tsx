import Link from "next/link";
import { BikeImage } from "@/components/BikeImage";
import { MidAds } from "@/components/CoupangCard";
import { JsonLd } from "@/components/JsonLd";
import { BRANDS, FILMS, GUIDES, MODELS } from "@/data/catalog";
import { SITE_NAME, SITE_SUB, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_SUB,
        }}
      />
      <section className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-copper">나두 · NADOO</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-ink sm:text-5xl">{SITE_TAGLINE}</h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-muted">{SITE_SUB}</p>
          <p className="mt-4 text-sm text-muted">
            브랜드 {BRANDS.length}곳 · 모델 {MODELS.length}대 · 영화 {FILMS.length}편
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/brands" className="rounded-full bg-asphalt px-4 py-2 text-sm font-semibold text-bg">
              브랜드부터
            </Link>
            <Link href="/beginner" className="rounded-full border border-line px-4 py-2 text-sm hover:border-copper">
              뭐부터 타지
            </Link>
            <Link href="/films" className="rounded-full border border-line px-4 py-2 text-sm hover:border-copper">
              영화 속 바이크
            </Link>
            <Link href="/countries" className="rounded-full border border-line px-4 py-2 text-sm hover:border-copper">
              나라별
            </Link>
          </div>
        </div>
        <BikeImage slug="kawasaki-h2" alt="가와사키 닌자 H2" priority />
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl">종류</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={`/types/${guide.slug}`} className="rounded-2xl border border-line bg-card p-4 hover:border-copper/50">
              <span className="text-[11px] tracking-wide text-copper">{guide.nameEn}</span>
              <span className="mt-1 block font-serif text-xl">{guide.nameKo}</span>
              <span className="mt-2 block text-sm leading-6 text-muted">{guide.lead}</span>
            </Link>
          ))}
        </div>
      </section>

      <MidAds seed="home" />

      <section>
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-serif text-2xl">브랜드</h2>
          <Link href="/brands" className="text-sm text-copper underline">
            모두
          </Link>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((brand) => (
            <li key={brand.slug}>
              <Link href={`/brands/${brand.slug}`} className="block rounded-2xl border border-line bg-card p-4 hover:border-copper/50">
                <span className="text-[11px] text-copper">
                  {brand.country} · {brand.founded}
                </span>
                <span className="mt-1 block font-serif text-xl">{brand.nameKo}</span>
                <span className="text-xs text-muted">{brand.nameEn}</span>
                <span className="mt-2 block text-sm leading-6 text-muted">{brand.character}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-serif text-2xl">영화 속 오토바이</h2>
          <Link href="/films" className="text-sm text-copper underline">
            모두
          </Link>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {FILMS.slice(0, 6).map((film) => (
            <li key={film.slug}>
              <Link href={`/films/${film.slug}`} className="block rounded-2xl border border-line p-4 hover:border-copper/50">
                <span className="text-[11px] text-copper">{film.year}</span>
                <span className="mt-1 block font-serif text-lg">
                  {film.titleKo} <span className="text-sm text-muted">({film.titleEn})</span>
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted">{film.scene}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-2xl bg-asphalt p-6 text-bg">
        <h2 className="font-serif text-2xl">자동차 아카이브</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-bg/80">
          나두의 영화 속 자동차와 브랜드 카탈로그도 있습니다. 분노의 질주, 007, 미션 임파서블, 영국차, 미국차, 그란 투리스모, 러쉬, 그리고 용품 모음 오토픽스.
        </p>
        <Link href="/cars" className="mt-4 inline-flex rounded-full bg-bg px-4 py-2 text-sm font-semibold text-ink">
          자동차 섹션
        </Link>
      </section>
      </>
  );
}
