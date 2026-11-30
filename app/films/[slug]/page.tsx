import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeImage } from "@/components/BikeImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { JsonLd } from "@/components/JsonLd";
import { SpecTable } from "@/components/SpecTable";
import { FILMS, filmBySlug, modelBySlug } from "@/data/catalog";
import { absUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return FILMS.map((film) => ({ slug: film.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const film = filmBySlug(slug);
  if (!film) return {};
  return pageMetadata({
    title: `${film.titleKo}의 오토바이`,
    description: `${film.titleEn} (${film.year}). ${film.scene}`,
    path: `/films/${film.slug}`,
  });
}

export default async function FilmPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const film = filmBySlug(slug);
  if (!film) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${film.titleKo}의 오토바이`,
          inLanguage: "ko",
          about: film.titleEn,
          url: absUrl(`/films/${film.slug}`),
        }}
      />
      <Breadcrumbs items={[{ href: "/films", label: "영화" }, { label: film.titleKo }]} />
      <p className="text-xs tracking-wide text-copper">{film.year}</p>
      <h1 className="mt-1 font-serif text-4xl">
        {film.titleKo} <span className="text-2xl text-muted">{film.titleEn}</span>
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{film.scene}</p>
      <BikeImage className="mt-6" slug={film.imageSlug} alt={`${film.titleKo}에 나온 모터사이클`} priority />
      <div className="prose-site mt-6 max-w-3xl space-y-4">
        {film.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <MidAds seed={film.slug} />
      <section className="space-y-8">
        <h2 className="font-serif text-2xl">나온 바이크</h2>
        {film.bikes.map((bike) => {
          const model = bike.modelSlug ? modelBySlug(bike.modelSlug) : undefined;
          return (
            <article key={bike.nameEn} className="rounded-2xl border border-line bg-card p-4">
              <h3 className="font-serif text-xl">{bike.nameKo}</h3>
              <p className="text-sm text-muted">{bike.nameEn}</p>
              <p className="mt-2 text-sm">역할: {bike.role}</p>
              <p className="mt-2 text-sm leading-6">{bike.note}</p>
              {model ? (
                <>
                  <div className="mt-4">
                    <SpecTable model={model} />
                  </div>
                  <Link href={`/models/${model.slug}`} className="mt-3 inline-block text-sm text-copper underline">
                    {model.nameKo} 모델 페이지
                  </Link>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted">양산 모델 페이지는 없습니다. 공장 제원을 만들지 않았습니다.</p>
              )}
            </article>
          );
        })}
      </section>
    </>
  );
}
