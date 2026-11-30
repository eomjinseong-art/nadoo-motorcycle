import Link from "next/link";
import { BikeImage } from "@/components/BikeImage";
import { brandBySlug, typeLabel } from "@/data/catalog";
import type { Model } from "@/data/types";

export function ModelCard({ model }: { model: Model }) {
  const brand = brandBySlug(model.brand);
  return (
    <Link
      href={`/models/${model.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card hover:border-copper/50"
    >
      <BikeImage slug={model.slug} alt={`${model.nameKo} ${model.nameEn}`} className="[&_img]:rounded-none [&_figcaption]:hidden" />
      <span className="flex flex-1 flex-col p-4">
        <span className="text-[11px] tracking-wide text-copper">
          {brand?.nameKo} · {typeLabel(model.type)}
        </span>
        <span className="mt-1 font-serif text-lg leading-snug text-ink group-hover:text-copper">{model.nameKo}</span>
        <span className="text-xs text-muted">{model.nameEn}</span>
        <span className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{model.summary}</span>
      </span>
    </Link>
  );
}
