import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidAds } from "@/components/CoupangCard";
import { modelBySlug } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "입문 추천",
  description: "처음 타는 오토바이를 용도별로 고르는 법. 시트고, 무게, 출력을 먼저 봅니다.",
  path: "/beginner",
});

const PICKS = [
  {
    title: "도시와 출퇴근",
    text: "가벼움과 낮은 시트가 먼저입니다. 출력은 그다음입니다.",
    slugs: ["honda-super-cub", "honda-nc750x", "re-classic-350", "kawasaki-vulcan-s"],
  },
  {
    title: "첫 중형 네이키드",
    text: "70마력 안팎, 습윤 200kg 아래를 먼저 보세요. 리터급은 두 번째 바이크여도 늦지 않습니다.",
    slugs: ["yamaha-mt-07", "suzuki-sv650", "honda-cb650r", "ktm-390-duke"],
  },
  {
    title: "클래식",
    text: "예쁜 바이크일수록 손목과 클러치를 시승에서 확인하세요.",
    slugs: ["triumph-bonneville-t100", "re-interceptor-650", "guzzi-v7", "kawasaki-w800"],
  },
  {
    title: "낮은 크루저",
    text: "발이 닿는 것과 차가 가벼운 것은 다릅니다. 둘 다 보세요.",
    slugs: ["honda-rebel-1100", "indian-scout", "re-meteor-350", "harley-nightster"],
  },
  {
    title: "여행",
    text: "스크린과 탱크, 그리고 정지했을 때의 시트고. 어드벤처는 멋있어 보이지만 키가 안 맞으면 매일 위험합니다.",
    slugs: ["re-himalayan-450", "kawasaki-versys-650", "yamaha-tenere-700", "triumph-tiger-900"],
  },
  {
    title: "스포츠를 배우고 싶을 때",
    text: "풀 카울의 첫 차는 쿼터나 미들급으로 충분합니다.",
    slugs: ["kawasaki-ninja-400", "yamaha-r7", "ktm-rc390"],
  },
];

export default function BeginnerPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "입문" }]} />
      <h1 className="font-serif text-4xl">뭐부터 타지</h1>
      <div className="prose-site mt-4 max-w-3xl space-y-4">
        <p>
          배기량 숫자보다 세 가지가 먼저입니다. 정지해서 두 발이 닿는지, 차를 세운 채 밀 수 있는지, 한 시간 뒤에 손목이 괜찮은지.
        </p>
        <p>
          아래는 용도별 출발점입니다. 정답이 아니라, 이 사이트 안에서 비교를 시작하라는 목록입니다. 면허와 보험, 보호장비는 바이크보다 앞섭니다.
        </p>
      </div>
      <MidAds seed="beginner" />
      <div className="space-y-8">
        {PICKS.map((pick) => (
          <section key={pick.title}>
            <h2 className="font-serif text-2xl">{pick.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{pick.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pick.slugs.map((slug) => {
                const model = modelBySlug(slug);
                if (!model) return null;
                return (
                  <li key={slug}>
                    <Link href={`/models/${slug}`} className="inline-flex rounded-full border border-line px-3 py-2 text-sm hover:border-copper">
                      {model.nameKo}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm leading-7 text-muted">
        100마력이 넘는 네이키드와 리터 스포츠, 300kg이 넘는 투어러는 목록에 일부러 넣지 않았습니다.{" "}
        <Link href="/types" className="text-copper underline">
          종류 설명
        </Link>
        을 먼저 읽고, 시승에서 발을 땅에 대 보세요.
      </p>
    </>
  );
}
