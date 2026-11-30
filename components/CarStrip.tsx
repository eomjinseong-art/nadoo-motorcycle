import { CAR_SITES, carSiteUrl, type NetworkMedium } from "@/lib/site";

const linkClass =
  "shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted hover:border-copper/60 hover:text-copper";

export function CarStrip({ medium }: { medium: NetworkMedium }) {
  return (
    <div className={medium === "header" ? "border-b border-line/80 bg-card/80" : "border-t border-line"}>
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2">
        <span className="shrink-0 text-[11px] tracking-wide text-copper">자동차</span>
        {CAR_SITES.map((site) => (
          <a key={site.id} href={carSiteUrl(site, medium)} className={linkClass}>
            {site.label}
          </a>
        ))}
      </div>
    </div>
  );
}
