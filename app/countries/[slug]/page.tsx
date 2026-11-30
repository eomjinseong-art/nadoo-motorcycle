import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { COUNTRIES, brandBySlug, modelsByBrand } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COUNTRIES.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = COUNTRIES.find((item) => item.slug === slug);
  if (!country) return {};
  return pageMetadata({
    title: `${country.nameKo} 모터사이클`,
    description: country.blurb,
    path: `/countries/${country.slug}`,
  });
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = COUNTRIES.find((item) => item.slug === slug);
  if (!country) notFound();
  return (
    <>
      <Breadcrumbs items={[{ href: "/countries", label: "나라" }, { label: country.nameKo }]} />
      <p className="text-xs tracking-wide text-copper">{country.nameEn}</p>
      <h1 className="mt-1 font-serif text-4xl">{country.nameKo}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{country.blurb}</p>
      <MidAds seed={country.slug} count={1} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {country.brands.map((item) => {
          const brand = brandBySlug(item.slug);
          if (!brand) return null;
          const count = modelsByBrand(brand.slug).length;
          return (
            <li key={item.slug}>
              <Link href={`/brands/${brand.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
                <span className="font-serif text-2xl">{brand.nameKo}</span>
                <span className="mt-1 block text-sm text-muted">{brand.nameEn}</span>
                <span className="mt-2 block text-sm leading-6">{brand.character}</span>
                <span className="mt-2 block text-xs text-copper">
                  모델 {count}
                  {item.note ? ` · ${item.note}` : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
