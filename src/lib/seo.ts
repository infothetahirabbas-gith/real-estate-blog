import type { Metadata } from "next";
import { brand } from "@/config/brand";
export function pageMeta(title: string, description: string, path: string, opts: { noindex?: boolean; image?: { src: string; alt: string } } = {}): Metadata {
  const url = `${brand.url}${path}`;
  return {
    title: `${title} | ${brand.name}`,
    description,
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { title, description, url, siteName: brand.name, type: "website", images: [{ url: opts.image ? `${brand.url}${opts.image.src}` : `${brand.url}/images/hero.webp`, width: opts.image ? 1200 : 1920, height: opts.image ? 750 : 1281, alt: opts.image?.alt ?? "City skyline at dusk" }] },
    twitter: { card: "summary_large_image", title, description, images: [opts.image ? `${brand.url}${opts.image.src}` : `${brand.url}/images/hero.webp`] },
  };
}
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data) });
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${brand.url}${it.path}` })),
});
