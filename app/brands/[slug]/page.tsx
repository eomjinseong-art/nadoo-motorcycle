import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeImage } from "@/components/BikeImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { JsonLd } from "@/components/JsonLd";
import { ModelCard } from "@/components/ModelCard";
import { BIKE_TYPES, BRANDS, brandBySlug, modelsByBrand, typeLabel } from "@/data/catalog";
import { absUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return {};
  return pageMetadata({
    title: `${brand.nameKo} (${brand.nameEn})`,
    description: `${brand.character} ${brand.nameKo}의 역사와 종류별 라인업.`,
    path: `/brands/${brand.slug}`,
  });
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();
  const models = modelsByBrand(brand.slug);
  const hero = models[0];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Brand",
          name: brand.nameEn,
          alternateName: brand.nameKo,
          url: absUrl(`/brands/${brand.slug}`),
          description: brand.character,
        }}
      />
      <Breadcrumbs items={[{ href: "/brands", label: "브랜드" }, { label: brand.nameKo }]} />
      <p className="text-xs tracking-wide text-copper">
        {brand.country} · {brand.founded}
      </p>
      <h1 className="mt-1 font-serif text-4xl">
        {brand.nameKo} <span className="text-2xl text-muted">{brand.nameEn}</span>
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{brand.character}</p>
      {hero ? (
        <BikeImage className="mt-6" slug={hero.slug} alt={`${brand.nameKo} ${hero.nameKo}`} priority />
      ) : null}
      <section className="prose-site mt-8 max-w-3xl space-y-4">
        <h2 className="font-serif text-2xl">역사</h2>
        {brand.history.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <MidAds seed={brand.slug} />
      <section>
        <h2 className="font-serif text-2xl">라인업</h2>
        {BIKE_TYPES.map((type) => {
          const group = models.filter((model) => model.type === type);
          if (group.length === 0) return null;
          return (
            <div key={type} className="mt-6">
              <h3 className="text-sm font-semibold text-copper">
                <Link href={`/types/${type}`}>{typeLabel(type)}</Link>
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((model) => (
                  <ModelCard key={model.slug} model={model} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
