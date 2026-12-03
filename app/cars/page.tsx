import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { YoutubeTraffic } from "@/components/YoutubeTraffic";
import { CAR_SITES, carSiteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "자동차",
  description: "나두의 영화 속 자동차 아카이브와 영국차, 미국차, 오토픽스.",
  path: "/cars",
});

export default function CarsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "자동차" }]} />
      <h1 className="font-serif text-4xl">자동차</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        나두모터사이클의 옆 방입니다. 영화 속 차와 브랜드 카탈로그, 용품 모음을 헤더와 푸터에서도 오갑니다.
      </p>
      <MidAds seed="cars" count={1} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {CAR_SITES.map((site) => (
          <li key={site.id}>
            <a href={carSiteUrl(site, "home")} className="block rounded-2xl border border-line bg-card p-5 hover:border-copper/50">
              <span className="font-serif text-2xl">{site.label}</span>
              <span className="mt-2 block text-sm leading-6 text-muted">{site.blurb}</span>
            </a>
          </li>
        ))}
      </ul>
      <YoutubeTraffic variant="card" />
    </>
  );
}
