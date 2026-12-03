import { YOUTUBE_TRAFFIC, YOUTUBE_TRAFFIC_TAGLINE } from "@/lib/site";

const chipClass =
  "rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:border-copper/60 hover:text-copper";

function TrafficLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}

export function YoutubeTraffic({ variant = "line" }: { variant?: "line" | "card" }) {
  const primary = YOUTUBE_TRAFFIC.find((site) => site.role === "primary");
  const chips = YOUTUBE_TRAFFIC.filter((site) => site.role === "chip");
  const card = variant === "card";

  return (
    <aside
      aria-label="나두 유튜브 신호등"
      className={
        card
          ? "mt-8 max-w-3xl rounded-2xl border border-line bg-card px-4 py-3"
          : "mt-6 max-w-3xl border-t border-line pt-4"
      }
    >
      {card ? <p className="font-serif text-lg text-ink">유튜브 신호등</p> : null}
      <p className={card ? "mt-1 text-sm leading-6 text-muted" : "text-xs leading-5 text-muted"}>
        {YOUTUBE_TRAFFIC_TAGLINE}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        {primary ? (
          <TrafficLink
            href={primary.href}
            className="text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:text-copper"
          >
            {primary.label}
          </TrafficLink>
        ) : null}
        {chips.map((site) => (
          <TrafficLink key={site.id} href={site.href} className={chipClass}>
            {site.label}
          </TrafficLink>
        ))}
      </div>
    </aside>
  );
}
