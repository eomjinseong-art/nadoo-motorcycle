import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { FILMS } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "영화 속 오토바이",
  description: "터미네이터 2, 탑건, 본드, 매트릭스 등 영화에 나온 바이크와 그 모델.",
  path: "/films",
});

export default function FilmsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "영화" }]} />
      <h1 className="font-serif text-4xl">영화 속 오토바이</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        영화, 장면, 기종을 나눠 적습니다. 양산차가 아니면 양산차가 아니라고 적고, 자료가 갈리면 갈린다고 적습니다.
      </p>
      <MidAds seed="films" count={1} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {FILMS.map((film) => (
          <li key={film.slug}>
            <Link href={`/films/${film.slug}`} className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
              <span className="text-xs text-copper">{film.year}</span>
              <span className="mt-1 block font-serif text-2xl">{film.titleKo}</span>
              <span className="text-sm text-muted">{film.titleEn}</span>
              <span className="mt-2 block text-sm leading-6">{film.scene}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
