import { COUPANG_URL } from "@/lib/site";

const COPY = [
  {
    icon: "🪖",
    ko: "머리통은 하나뿐입니다. 헬멧부터.",
    en: "One head. Start with the helmet.",
  },
  {
    icon: "🧤",
    ko: "그립은 손끝에서 갈라집니다. 장갑 한 켤레.",
    en: "The grip starts at your fingers.",
  },
  {
    icon: "🧥",
    ko: "바람은 시원해도 아스팔트는 차갑습니다. 자켓.",
    en: "The wind is kind. The road is not.",
  },
  {
    icon: "📷",
    ko: "그 코너, 집에 가서 다시 보고 싶지 않나요.",
    en: "That corner deserves a replay. Action cam.",
  },
] as const;

const CSS = `
.cpcard{display:block;margin:1.5rem auto;max-width:48rem;border-radius:1rem;border:1px solid rgba(180,83,42,.28);background:rgba(180,83,42,.06);padding:1.1rem 1.25rem;color:inherit;text-decoration:none;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}
.cpcard:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.1);border-color:rgba(180,83,42,.7)}
.cpcard:active{transform:translateY(0)}
.cpcard:focus-visible{outline:2px solid #b4532a;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cpcard,.cpcard:hover,.cpcard:active{transition:none;transform:none}}
`;

export function CoupangCard({ variant = 0 }: { variant?: number }) {
  const copy = COPY[Math.abs(variant) % COPY.length];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a
        href={COUPANG_URL}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        aria-label={`광고: ${copy.ko} — 쿠팡에서 보기 (새 창)`}
        className="cpcard"
      >
        <span style={{ display: "flex", alignItems: "center", gap: "0.9rem", flexWrap: "wrap" }}>
          <span aria-hidden="true" style={{ fontSize: "1.9rem", lineHeight: 1 }}>
            {copy.icon}
          </span>
          <span style={{ flex: "1 1 14rem", minWidth: 0, display: "block" }}>
            <span style={{ display: "block", fontWeight: 650, lineHeight: 1.5 }}>{copy.ko}</span>
            <span style={{ display: "block", marginTop: "0.15rem", fontSize: "0.85rem", opacity: 0.7, lineHeight: 1.4 }}>
              {copy.en} · 라이딩 기어
            </span>
          </span>
          <span
            aria-hidden="true"
            style={{
              flexShrink: 0,
              display: "inline-block",
              borderRadius: "999px",
              background: "#b4532a",
              color: "#fff",
              padding: "0.55rem 1.1rem",
              fontSize: "0.9rem",
              fontWeight: 650,
              whiteSpace: "nowrap",
            }}
          >
            쿠팡에서 보기
          </span>
        </span>
        <span style={{ display: "block", marginTop: "0.75rem", fontSize: "0.75rem", opacity: 0.72, lineHeight: 1.55 }}>
          <span
            style={{
              marginRight: "0.35rem",
              border: "1px solid rgba(180,83,42,0.45)",
              borderRadius: "4px",
              padding: "0 0.3rem",
            }}
          >
            광고
          </span>
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </span>
      </a>
    </>
  );
}

export function MidAds({ seed, count = 2, shift = 0 }: { seed: string; count?: 1 | 2; shift?: number }) {
  const n = Array.from(seed).reduce((sum, ch) => sum + ch.charCodeAt(0), 0) + shift;
  return (
    <>
      <CoupangCard variant={n} />
      {count === 2 ? <CoupangCard variant={n + 1} /> : null}
    </>
  );
}
