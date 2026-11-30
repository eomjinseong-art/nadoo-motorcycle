import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { GUIDES } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "바이크 종류",
  description: "크루저, 스포츠, 네이키드, 어드벤처, 클래식, 투어링의 차이와 입문 포인트.",
  path: "/types",
});

export default function TypesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "종류" }]} />
      <h1 className="font-serif text-4xl">종류</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        같은 배기량이라도 자세와 바퀴, 방풍이 다릅니다. 이름을 외우기 전에 어디에 앉는지부터 보면 고르기가 쉬워집니다.
      </p>
      <MidAds seed="types" count={1} />
      <ul className="grid gap-4">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/types/${guide.slug}`} className="block rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
              <span className="text-xs text-copper">{guide.nameEn}</span>
              <span className="mt-1 block font-serif text-2xl">{guide.nameKo}</span>
              <span className="mt-2 block leading-7">{guide.lead}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/beginner" className="text-copper underline">
          처음 탈 바이크 고르기
        </Link>
      </p>
    </>
  );
}
