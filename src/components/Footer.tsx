"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { categories } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import NewsletterForm from "@/components/NewsletterForm";

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Explore",
    links: categories.slice(0, 6).map((c) => [c.name, `/${c.slug}/`] as [string, string]),
  },
  {
    title: "Property Topics",
    links: categories.slice(6, 12).map((c) => [c.name, `/${c.slug}/`] as [string, string]),
  },
  {
    title: "More Topics",
    links: categories.slice(12).map((c) => [c.name, `/${c.slug}/`] as [string, string]),
  },
  {
    title: "Countries",
    links: [
      ...countries.map((c) => [c.name, `/${c.slug}/`] as [string, string]),
      ["Global edition", "/"],
      ["Search places", "/search/"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Guide library", "/resources/"],
      ["Calculators", "/calculators/"],
      ["Glossary", "/glossary/"],
      ["Research", "/research/"],
      ["Market Insights", "/market-insights/"],
      ["News", "/news/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about/"],
      ["Contact", "/contact/"],
      ["Write for Us", "/write-for-us/"],
      ["Advertise", "/advertise/"],
      ["Authors", "/authors/"],
      ["Newsletter", "/newsletter/"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "/privacy-policy/"],
      ["Terms", "/terms/"],
      ["Cookie Policy", "/cookie-policy/"],
      ["Disclaimer", "/disclaimer/"],
      ["Accessibility", "/accessibility/"],
      ["Sitemap", "/sitemap/"],
    ],
  },
];

const standardsLinks: [string, string][] = [
  ["Editorial Policy", "/editorial-policy/"],
  ["Fact-Checking Policy", "/fact-checking-policy/"],
  ["Corrections Policy", "/corrections-policy/"],
  ["Review Policy", "/review-policy/"],
];

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 700);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
      className={`fixed bottom-5 right-5 z-[60] grid place-items-center w-11 h-11 rounded-full bg-[#0d1b2a] text-[#d9b45b] border border-[#d9b45b]/50 shadow-2xl transition-all duration-300 hover:bg-[#13293f] hover:-translate-y-1 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#0d1b2a] text-[#dbe4ee]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(50rem 22rem at 8% -10%, rgba(217,180,91,0.20), transparent 60%), radial-gradient(44rem 20rem at 95% 0%, rgba(15,118,110,0.32), transparent 60%)",
        }}
      />
      <div className="relative">
        {/* Newsletter band */}
        <div className="wrap pt-14">
          <div className="grid gap-8 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d9b45b]">Weekly briefing</p>
              <h2 className="font-display text-3xl font-bold text-white mt-2 leading-tight">
                One email. Your country. <span className="gold-text">No hype.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a9bccd] max-w-md">
                Buying, renting, investing and mortgage explainers for the United States, United Kingdom,
                Canada and Australia, labelled by jurisdiction. Consent based, unsubscribe in one click.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {countries.map((c) => (
                  <Link key={c.slug} href={`/${c.slug}/`} className="chip chip-dark">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-[#fffdf8] p-5 text-[#0d1b2a] shadow-2xl">
              <NewsletterForm compact />
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="wrap py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.5fr_repeat(7,1fr)]">
          <div className="sm:col-span-2 md:col-span-3 xl:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${brand.name} home`}>
              <svg viewBox="0 0 48 48" className="logo-mark w-10 h-10" aria-hidden="true">
                <rect x="1" y="1" width="46" height="46" rx="11" fill="#13293f" stroke="#d9b45b" strokeOpacity="0.45" />
                <g className="logo-roof">
                  <path d="M7 21 L24 9 L41 21" fill="none" stroke="#d9b45b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <rect x="12" y="24" width="7" height="15" rx="1" fill="#f7f2e9" fillOpacity="0.92" />
                <rect x="21" y="19" width="8" height="20" rx="1" fill="#f7f2e9" />
                <rect x="31" y="26" width="6" height="13" rx="1" fill="#f7f2e9" fillOpacity="0.8" />
                <rect className="win" x="23.5" y="22" width="3" height="4" fill="#d9b45b" />
                <rect className="win" x="14" y="27" width="3" height="4" fill="#d9b45b" style={{ animationDelay: "0.9s" }} />
              </svg>
              <span className="font-display text-2xl font-bold text-white">{brand.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#a9bccd] max-w-xs">{brand.description}</p>
            <p className="mt-3 text-sm font-semibold text-[#d9b45b]">{brand.tagline}</p>
            {brand.social.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {brand.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="chip chip-dark" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {brand.isWorkingName && (
              <p className="mt-4 text-xs text-[#7d90a5]">
                Working title. Final brand name to be confirmed by the publisher.
              </p>
            )}
          </div>

          {cols.map((col) => (
            <nav key={col.title} aria-label={`Footer: ${col.title}`}>
              <p className="font-semibold text-white text-sm uppercase tracking-wider">{col.title}</p>
              <span aria-hidden="true" className="mt-2 block h-0.5 w-8 rounded-full bg-gradient-to-r from-[#b98a2f] to-transparent" />
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={`${col.title}-${href}`}>
                    <Link href={href} className="footer-link text-[#c8d6e4]">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Standards strip */}
        <div className="border-t border-white/10">
          <div className="wrap py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9b45b]">Our standards</span>
            {standardsLinks.map(([label, href]) => (
              <Link key={href} href={href} className="footer-link text-[#c8d6e4]">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal bar */}
        <div className="border-t border-white/10 bg-black/20">
          <div className="wrap py-5 text-xs text-[#7d90a5] flex flex-wrap gap-3 justify-between">
            <p>
              © {new Date().getFullYear()} {brand.name}. Educational information only, not financial, legal or tax advice.
            </p>
            <p>Country rules are labelled by jurisdiction. Always check official sources for your transaction.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
