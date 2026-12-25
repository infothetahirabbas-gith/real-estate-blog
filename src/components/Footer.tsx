import Link from "next/link";
import { brand } from "@/config/brand";
import { countries } from "@/data/countries";
const cols: { title: string; links: [string, string][] }[] = [
  { title: "Explore", links: [["Buying", "/buying/"], ["Selling", "/selling/"], ["Renting", "/renting/"], ["Investing", "/investing/"], ["Mortgages", "/mortgages/"], ["Property Management", "/property-management/"]] },
  { title: "Property Topics", links: [["Commercial Real Estate", "/commercial-real-estate/"], ["Residential Real Estate", "/residential-real-estate/"], ["Property Law", "/property-law/"], ["Property Taxes", "/property-taxes/"], ["Home Improvement", "/home-improvement/"], ["Luxury Real Estate", "/luxury-real-estate/"]] },
  { title: "Countries", links: countries.map((c) => [c.name, `/${c.slug}/`] as [string, string]) },
  { title: "Resources", links: [["Guides", "/resources/"], ["Calculators", "/calculators/"], ["Glossary", "/glossary/"], ["Research", "/research/"], ["Market Insights", "/market-insights/"], ["News", "/news/"]] },
  { title: "Company", links: [["About", "/about/"], ["Contact", "/contact/"], ["Write for Us", "/write-for-us/"], ["Advertise", "/advertise/"], ["Authors", "/authors/"], ["Editorial Policy", "/editorial-policy/"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy-policy/"], ["Terms", "/terms/"], ["Cookie Policy", "/cookie-policy/"], ["Disclaimer", "/disclaimer/"], ["Accessibility", "/accessibility/"], ["Sitemap", "/sitemap/"]] },
];
export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-[#dbe4ee] mt-20">
      <div className="wrap py-14 grid gap-10 lg:grid-cols-[1.4fr_repeat(6,1fr)] md:grid-cols-3 sm:grid-cols-2">
        <div>
          <p className="font-display text-2xl font-bold text-white">{brand.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#a9bccd]">{brand.description}</p>
          <Link href="/newsletter/" className="inline-block mt-5 bg-[#b98a2f] hover:bg-[#d9b45b] hover:text-[#0d1b2a] text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors">Get the weekly briefing</Link>
          {brand.isWorkingName && <p className="mt-4 text-xs text-[#7d90a5]">Working title. Final brand name to be confirmed by the publisher.</p>}
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-semibold text-white text-sm uppercase tracking-wider">{col.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-[#d9b45b]">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-5 text-xs text-[#7d90a5] flex flex-wrap gap-3 justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. Educational information only, not financial, legal or tax advice.</p>
          <p>Country rules are labelled by jurisdiction. Always check official sources for your transaction.</p>
        </div>
      </div>
    </footer>
  );
}
