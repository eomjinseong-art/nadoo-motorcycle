import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { ModelCard } from "@/components/ModelCard";
import { GUIDES, guideBySlug, modelBySlug } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  return pageMetadata({
    title: `${guide.nameKo}란`,
    description: guide.lead,
    path: `/types/${guide.slug}`,
  });
}

export default async function TypePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const examples = guide.examples.map((id) => modelBySlug(id)).filter((item) => item !== undefined);
  return (
    <>
      <Breadcrumbs items={[{ href: "/types", label: "종류" }, { label: guide.nameKo }]} />
      <p className="text-xs tracking-wide text-copper">{guide.nameEn}</p>
      <h1 className="mt-1 font-serif text-4xl">{guide.nameKo}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{guide.lead}</p>
      <section className="mt-6 max-w-3xl">
        <h2 className="font-serif text-2xl">이렇게 다릅니다</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {guide.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <MidAds seed={guide.slug} count={1} />
      <section className="max-w-3xl">
        <h2 className="font-serif text-2xl">고를 때</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {guide.watch.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="font-serif text-2xl">이 사이트에서 보기</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {examples.map((model) => (
            <ModelCard key={model.slug} model={model} />
          ))}
        </div>
      </section>
    </>
  );
}
