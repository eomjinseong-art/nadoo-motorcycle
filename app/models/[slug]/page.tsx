import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeImage } from "@/components/BikeImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CarCta } from "@/components/CarCta";
import { MidAds } from "@/components/CoupangCard";
import { JsonLd } from "@/components/JsonLd";
import { ModelCard } from "@/components/ModelCard";
import { SpecTable } from "@/components/SpecTable";
import { MODELS, brandBySlug, modelBySlug, relatedModels, typeLabel } from "@/data/catalog";
import { FILMS } from "@/data/films";
import credits from "@/data/images.json";
import type { ImageCredit } from "@/data/types";
import { absUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return MODELS.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const model = modelBySlug(slug);
  if (!model) return {};
  const brand = brandBySlug(model.brand);
  return pageMetadata({
    title: `${model.nameKo} (${model.nameEn}) 제원`,
    description: `${brand?.nameKo ?? ""} ${model.nameKo}. ${model.summary}`,
    path: `/models/${model.slug}`,
    image: (credits as Record<string, ImageCredit>)[model.slug]?.src,
  });
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = modelBySlug(slug);
  if (!model) notFound();
  const brand = brandBySlug(model.brand);
  const films = FILMS.filter((film) => film.bikes.some((bike) => bike.modelSlug === model.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Motorcycle",
    name: `${model.nameKo} (${model.nameEn})`,
    brand: brand?.nameEn,
    url: absUrl(`/models/${model.slug}`),
    image: absUrl((credits as Record<string, ImageCredit>)[model.slug]?.src ?? "/og.png"),
    description: model.summary,
    vehicleModelDate: model.years,
    additionalProperty: [
      { "@type": "PropertyValue", name: "엔진", value: model.engine },
      { "@type": "PropertyValue", name: "배기량", value: `${model.cc} cc` },
      { "@type": "PropertyValue", name: "출력", value: model.power },
      { "@type": "PropertyValue", name: "토크", value: model.torque },
      { "@type": "PropertyValue", name: "무게", value: model.weight },
      { "@type": "PropertyValue", name: "시트고", value: model.seat },
      { "@type": "PropertyValue", name: "연료", value: model.fuel },
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { href: "/brands", label: "브랜드" },
          { href: brand ? `/brands/${brand.slug}` : "/brands", label: brand?.nameKo ?? "브랜드" },
          { label: model.nameKo },
        ]}
      />
      <p className="text-xs tracking-wide text-copper">
        {brand?.nameKo} · {typeLabel(model.type)}
      </p>
      <h1 className="mt-1 font-serif text-4xl">
        {model.nameKo} <span className="text-2xl text-muted">{model.nameEn}</span>
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{model.summary}</p>
      <BikeImage className="mt-6" slug={model.slug} alt={`${model.nameKo} ${model.nameEn} 모터사이클`} priority />
      <div className="mt-6 max-w-3xl overflow-hidden rounded-2xl border border-line bg-card p-4">
        <SpecTable model={model} />
        <p className="mt-3 text-xs leading-5 text-muted">
          표는 {model.specYear} 기준입니다. 순정 상태의 제조사 발표나 공개된 정리를 옮겼고, 측정 조건(건조·습윤)과 나라별 제한에 따라 달라집니다.
        </p>
      </div>
      <MidAds seed={model.slug} count={1} />
      <section className="mt-8 max-w-3xl">
        <h2 className="font-serif text-2xl">특징</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {model.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <CarCta content={model.slug} />
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-card p-4">
          <h2 className="font-serif text-xl">좋은 점</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
            {model.pros.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-card p-4">
          <h2 className="font-serif text-xl">아쉬운 점</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
            {model.cons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mt-8 max-w-3xl space-y-3">
        <h2 className="font-serif text-2xl">이런 사람에게</h2>
        <p className="leading-8">{model.suits}</p>
        <h2 className="font-serif text-2xl">한 가지</h2>
        <p className="leading-8">{model.fact}</p>
      </section>
      {films.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-serif text-2xl">영화에서</h2>
          <ul className="mt-3 space-y-2">
            {films.map((film) => (
              <li key={film.slug}>
                <Link href={`/films/${film.slug}`} className="text-copper underline">
                  {film.titleKo} ({film.year})
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <MidAds seed={model.slug} count={1} shift={2} />
      <section className="mt-10">
        <h2 className="font-serif text-2xl">같은 브랜드</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedModels(model).map((item) => (
            <ModelCard key={item.slug} model={item} />
          ))}
        </div>
      </section>
      </>
  );
}
