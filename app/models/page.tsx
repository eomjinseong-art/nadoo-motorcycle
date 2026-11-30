import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { ModelExplorer } from "@/components/ModelExplorer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "모델",
  description: "브랜드와 종류로 찾는 오토바이 모델. 제원, 사진, 장단점.",
  path: "/models",
});

export default function ModelsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "모델" }]} />
      <h1 className="font-serif text-4xl">모델</h1>
      <p className="mt-3 max-w-2xl leading-8 text-muted">
        이름이나 종류로 좁혀 보세요. 각 카드가 제원표와 사진으로 이어집니다.
      </p>
      <MidAds seed="models" count={1} />
      <ModelExplorer />
    </>
  );
}
