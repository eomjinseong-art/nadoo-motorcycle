import type { Metadata } from "next";
import credits from "@/data/images.json";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { ImageCredit } from "@/data/types";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "사진 출처",
  description: "나두모터사이클에 올린 사진의 출처.",
  path: "/credits",
});

export default function CreditsPage() {
  const rows = Object.values(credits as Record<string, ImageCredit>).sort((a, b) => a.slug.localeCompare(b.slug));
  return (
    <>
      <Breadcrumbs items={[{ label: "사진 출처" }]} />
      <h1 className="font-serif text-4xl">사진 출처</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        모델 사진은 위키미디어 공용 등에서 받아 이 저장소에 두었습니다. 각 사진의 원래 페이지로 돌아갑니다.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {rows.map((row) => (
          <li key={row.slug} className="border-b border-line pb-3">
            <span className="font-medium">{row.slug}</span>
            <span className="mt-1 block text-muted">
              {row.author ? `${row.author} · ` : ""}
              {row.license}
            </span>
            <a href={row.page} className="text-copper underline">
              {row.title || row.page}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
