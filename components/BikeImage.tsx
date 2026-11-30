import credits from "@/data/images.json";
import type { ImageCredit } from "@/data/types";

const map = credits as Record<string, ImageCredit>;

export function imageOf(slug: string) {
  return map[slug];
}

export function BikeImage({
  slug,
  alt,
  priority = false,
  className = "",
}: {
  slug: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const credit = map[slug];
  const src = credit?.src ?? "/images/placeholder.svg";
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={800}
        className="aspect-[16/10] w-full rounded-2xl bg-stone object-cover"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      {credit ? (
        <figcaption className="mt-2 text-[11px] leading-5 text-muted">
          사진:{" "}
          <a href={credit.page} className="underline hover:text-copper" rel="noopener noreferrer">
            {credit.title || "Wikimedia Commons"}
          </a>
          {credit.author ? ` · ${credit.author}` : ""}
          {credit.license ? ` · ${credit.license}` : ""}
        </figcaption>
      ) : null}
    </figure>
  );
}
