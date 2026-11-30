import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function absUrl(path: string) {
  if (path.startsWith("http")) return path;
  return new URL(path, SITE_URL).toString();
}

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = absUrl(opts.path);
  const image = opts.image ? absUrl(opts.image) : absUrl("/og.png");
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      url,
      siteName: SITE_NAME,
      title: `${opts.title} · ${SITE_NAME}`,
      description: opts.description,
      images: [{ url: image, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${opts.title} · ${SITE_NAME}`,
      description: opts.description,
      images: [image],
    },
  };
}
