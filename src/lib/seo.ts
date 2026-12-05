import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.shortName}`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_NG", siteName: site.name, title: full, description, url: path, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
