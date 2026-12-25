import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { brand } from "@/config/brand";
import { jsonLd } from "@/lib/seo";
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name}: Global Real Estate Knowledge`, template: `%s` },
  description: brand.description,
  openGraph: { siteName: brand.name, type: "website" },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", name: brand.name, url: brand.url, description: brand.description },
    { "@type": "WebSite", name: brand.name, url: brand.url,
      potentialAction: { "@type": "SearchAction", target: `${brand.url}/search/?q={query}`, "query-input": "required name=query" } },
  ]};
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(org)} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
