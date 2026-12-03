import Link from "next/link";
import { CarStrip } from "@/components/CarStrip";
import { YoutubeTraffic } from "@/components/YoutubeTraffic";
import { BRAND_LINE, DISCLAIMER, HUB_URL, NAV, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-stone/80">
      <CarStrip medium="footer" />
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm leading-6 text-muted">
        <p className="font-serif text-base text-ink">{SITE_NAME}</p>
        <p className="mt-1 text-xs tracking-wide text-copper">{BRAND_LINE}</p>
        <div className="mt-4 max-w-3xl space-y-2">
          <p>{DISCLAIMER}</p>
          <p>
            영화 장면은 공개된 제작 정보와 차량 기록을 맞춰 적었습니다. 의견이 갈리는 모델은 갈린다고 적습니다. 불법
            감상 사이트는 안내하지 않습니다.
          </p>
        </div>
        <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <Link href="/" className="underline decoration-line underline-offset-4 hover:text-copper">
            홈
          </Link>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="underline decoration-line underline-offset-4 hover:text-copper">
              {item.label}
            </Link>
          ))}
          <Link href="/credits" className="underline decoration-line underline-offset-4 hover:text-copper">
            사진 출처
          </Link>
          <a href={HUB_URL} className="underline decoration-line underline-offset-4 hover:text-copper">
            나두 허브
          </a>
        </nav>
        <YoutubeTraffic />
      </div>
    </footer>
  );
}
