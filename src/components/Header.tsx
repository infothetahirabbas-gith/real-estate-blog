"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { brand } from "@/config/brand";
import { categories, navItems, type Category } from "@/data/taxonomy";
import { countries } from "@/data/countries";
import { articles } from "@/data/articles";
import { categoryImages } from "@/data/images";
import { Logo } from "@/components/Logo";

/* Image registry entries may be a path string or an object with
   src and alt. Resolve defensively and fall back to the contracted
   local path when a slug is missing from the registry. */
function categoryImage(cat: Category): { src: string; alt: string } {
  const fallback = {
    src: `/images/category-${cat.slug}.webp`,
    alt: `${cat.name} guides and explainers`,
  };
  const raw = (categoryImages as Record<string, unknown> | undefined)?.[cat.slug];
  if (typeof raw === "string" && raw) return { src: raw, alt: fallback.alt };
  if (raw && typeof raw === "object") {
    const entry = raw as { src?: unknown; alt?: unknown };
    return {
      src: typeof entry.src === "string" && entry.src ? entry.src : fallback.src,
      alt: typeof entry.alt === "string" && entry.alt ? entry.alt : fallback.alt,
    };
  }
  return fallback;
}

function popularGuides(slug: string) {
  return articles
    .filter((a) => a.categorySlug === slug)
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    .slice(0, 3);
}

const tickerItems: { label: string; href: string }[] = [
  ...articles.filter((a) => a.featured).slice(0, 5).map((a) => ({ label: a.title, href: `/guides/${a.slug}/` })),
  ...categories.slice(0, 6).map((c) => ({ label: c.name, href: `/${c.slug}/` })),
  { label: "Mortgage calculators", href: "/calculators/" },
  { label: "Property glossary", href: "/glossary/" },
];

const resourceLinks: [string, string, string][] = [
  ["Guide library", "/resources/", "Every published guide in one place"],
  ["Calculators", "/calculators/", "Mortgage, yield and cost tools"],
  ["Glossary", "/glossary/", "Property words, plainly defined"],
  ["Research", "/research/", "Method, sources and limitations stated"],
  ["Newsletter", "/newsletter/", "One weekly briefing, your country edition"],
  ["Search", "/search/", "Guides, topics, places and terms"],
];

const popularSearches = ["Stamp duty", "Rental yield", "Conveyancing", "Mortgage pre-approval", "Freehold vs leasehold"];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [country, setCountry] = useState("");
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [escClosed, setEscClosed] = useState<string | null>(null);
  const [accordion, setAccordion] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  /* Persisted country edition, synced when landing on a country hub */
  useEffect(() => {
    const fromPath = countries.find((c) => pathname === `/${c.slug}/` || pathname.startsWith(`/${c.slug}/`));
    if (fromPath) {
      setCountry(fromPath.slug);
      try { localStorage.setItem("country", fromPath.slug); } catch { /* private mode */ }
      return;
    }
    try { setCountry(localStorage.getItem("country") || ""); } catch { setCountry(""); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { setDrawerOpen(false); setSearchOpen(false); setOpenMega(null); }, [pathname]);

  /* Scroll shrink plus reading progress, rAF throttled, transform only */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  /* Scroll lock while drawer or search overlay is open */
  useEffect(() => {
    if (!drawerOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [drawerOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchOpen) { setSearchOpen(false); searchBtnRef.current?.focus(); }
      else if (drawerOpen) { setDrawerOpen(false); burgerRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, drawerOpen]);

  const pickCountry = (value: string) => {
    setCountry(value);
    try { localStorage.setItem("country", value); } catch { /* private mode */ }
    setDrawerOpen(false);
    router.push(value ? `/${value}/` : "/");
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href);

  const trapSearchTab = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !searchPanelRef.current) return;
    const focusables = searchPanelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Trending ticker: real guide and category links */}
      <div className="bg-[#0d1b2a] text-[#f7f2e9] text-xs">
        <div className="header-wrap flex items-center gap-3 py-1">
          <span className="hidden sm:inline-flex items-center gap-1.5 shrink-0 font-bold uppercase tracking-widest text-[#d9b45b]">
            <span className="ticker-dot w-1.5 h-1.5 rounded-full bg-[#d9b45b]" aria-hidden="true" />
            Trending
          </span>
          <div className="marquee marquee-mask flex-1 min-w-0" aria-label="Trending guides and topics">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <span key={copy} className="flex gap-10 pr-10" aria-hidden={copy === 1 || undefined}>
                  {tickerItems.map((item) => (
                    <Link
                      key={`${copy}-${item.href}-${item.label}`}
                      href={item.href}
                      tabIndex={copy === 1 ? -1 : undefined}
                      className="inline-flex min-h-9 items-center whitespace-nowrap font-medium hover:text-[#d9b45b] transition-colors"
                    >
                      <span className="text-[#d9b45b] mr-2" aria-hidden="true">◆</span>
                      {item.label}
                    </Link>
                  ))}
                </span>
              ))}
            </div>
          </div>
          <Link href="/newsletter/" className="hidden lg:inline-flex min-h-9 items-center shrink-0 font-semibold text-[#d9b45b] hover:underline">
            Free weekly briefing
          </Link>
        </div>
      </div>

      {/* Main glass bar */}
      <div
        className={`glass border-b border-[#e5ddcb] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_18px_40px_-22px_rgba(13,27,42,0.45)]" : "shadow-none"
        }`}
      >
        <div className={`header-wrap relative flex items-center gap-1.5 transition-all duration-300 ${scrolled ? "py-1.5" : "py-2.5"}`}>
<Link href="/" className="shrink-0 min-w-0" aria-label={`${brand.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Main navigation" className="hidden min-[1280px]:flex items-center gap-0 ml-2 flex-1 min-w-0">
            {navItems.map((item) => {
              const cat = item.categorySlug ? categories.find((c) => c.slug === item.categorySlug) : undefined;
              const isResources = item.label === "Resources";
              const hasMega = Boolean(cat) || isResources;
              const img = cat ? categoryImage(cat) : null;
              const guides = cat ? popularGuides(cat.slug) : [];
              return (
                <div
                  key={item.label}
                  className="group/nav"
                  onMouseEnter={() => { setOpenMega(item.label); setEscClosed(null); }}
                  onMouseLeave={() => setOpenMega((v) => (v === item.label ? null : v))}
                  onFocus={() => setOpenMega(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setOpenMega((v) => (v === item.label ? null : v));
                      setEscClosed(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && hasMega) {
                      setEscClosed(item.label);
                      setOpenMega(null);
                      (e.currentTarget.querySelector(":scope > a") as HTMLElement | null)?.focus();
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-haspopup={hasMega ? "true" : undefined}
                    aria-expanded={hasMega ? openMega === item.label && escClosed !== item.label : undefined}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="nav-link min-h-11 px-1.5 min-[1500px]:px-2.5 py-2 rounded-md text-[12.5px] min-[1500px]:text-[13.5px] font-semibold whitespace-nowrap hover:text-[#b98a2f] inline-flex items-center gap-0.5 transition-colors"
                  >
                    {item.label}
                    {hasMega && (
                      <svg className="nav-chevron w-3 h-3 text-[#b98a2f]" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    )}
                  </Link>

                  {cat && img && (
                    <div
                      className={`mega absolute top-full pt-3 z-50 ${escClosed === item.label ? "mega-closed" : ""}`}
                      style={{ left: "max(0.75rem, calc(50% - 29rem))", width: "min(58rem, calc(100vw - 1.5rem))" }}
                    >
                      <div className="rounded-2xl border border-[#e5ddcb] bg-white shadow-2xl overflow-hidden grid grid-cols-[15rem_1fr_14rem]">
                        <Link href={`/${cat.slug}/`} className="group relative block min-h-64 overflow-hidden" aria-label={`View all ${cat.name}`}>
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="240px"
                            className="object-cover kenburns"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 via-[#0d1b2a]/25 to-transparent" aria-hidden="true" />
                          <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#d9b45b]">Topic hub</span>
                            <span className="font-display text-xl font-bold leading-snug block mt-1">{cat.name}</span>
                            <span className="text-sm font-semibold text-[#f3dfa0]">View all guides →</span>
                          </span>
                        </Link>
                        <div className="p-5">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b98a2f]">Subtopics</p>
                          <ul className="mt-2 grid grid-cols-2 gap-x-5">
                            {cat.subcategories.slice(0, 12).map((s) => (
                              <li key={s.slug}>
                                <Link href={`/${cat.slug}/${s.slug}/`} className="mega-link flex min-h-9 items-center text-sm py-1.5 text-[#24344a]">
                                  {s.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 pt-3 border-t border-[#e5ddcb] flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
                            <Link href={`/${cat.slug}/`} className="text-[#b98a2f] hover:underline">View all {cat.name}</Link>
                            <span className="text-[#5b6b7a] font-medium">By country:</span>
                            {countries.map((c) => (
                              <Link key={c.slug} href={`/${c.slug}/`} className="text-[#0f766e] hover:underline">{c.short}</Link>
                            ))}
                          </div>
                        </div>
                        <div className="bg-[#f7f2e9] border-l border-[#e5ddcb] p-5">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b98a2f]">Popular guides</p>
                          {guides.length ? (
                            <ul className="mt-2 space-y-3">
                              {guides.map((g) => (
                                <li key={g.slug}>
                                  <Link href={`/guides/${g.slug}/`} className="group/guide block">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                                      {g.country} · {g.readingMinutes} min
                                    </span>
                                    <span className="block text-sm font-semibold leading-snug group-hover/guide:text-[#b98a2f] transition-colors">
                                      {g.title}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-2 text-sm text-[#5b6b7a] leading-relaxed">
                              Guides for this hub are in preparation. Browse the subtopics to see the full map.
                            </p>
                          )}
                          <Link href="/resources/" className="inline-block mt-4 text-sm font-semibold text-[#0f766e] hover:underline">
                            All guides →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {isResources && (
                    <div
                      className={`mega absolute top-full pt-3 z-50 ${escClosed === item.label ? "mega-closed" : ""}`}
                      style={{ left: "max(0.75rem, calc(50% - 21rem))", width: "min(42rem, calc(100vw - 1.5rem))" }}
                    >
                      <div className="rounded-2xl border border-[#e5ddcb] bg-white shadow-2xl p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b98a2f]">Resources and tools</p>
                        <ul className="mt-2 grid grid-cols-2 gap-x-6">
                          {resourceLinks.map(([label, href, blurb]) => (
                            <li key={href}>
                              <Link href={href} className="mega-link block py-2">
                                <span className="block text-sm font-semibold text-[#0d1b2a]">{label}</span>
                                <span className="block text-xs text-[#5b6b7a]">{blurb}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 pt-3 border-t border-[#e5ddcb] flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                          {countries.map((c) => (
                            <Link key={c.slug} href={`/${c.slug}/`} className="text-[#0f766e] hover:underline">{c.name} hub</Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 shrink-0">
            <label className="sr-only" htmlFor="country-select">Country edition</label>
            <select
              id="country-select"
              value={country}
              onChange={(e) => pickCountry(e.target.value)}
              className="hidden min-[1680px]:block text-sm font-medium border border-[#e5ddcb] rounded-lg px-2 py-2 bg-white hover:border-[#b98a2f] transition-colors cursor-pointer"
            >
              <option value="">Global edition</option>
              {countries.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <button
              ref={searchBtnRef}
              type="button"
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="site-search-panel"
              onClick={() => { setSearchOpen((v) => !v); setDrawerOpen(false); }}
              className="grid place-items-center w-11 h-11 shrink-0 rounded-lg border border-[#e5ddcb] bg-white/70 hover:border-[#b98a2f] hover:text-[#b98a2f] transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>
            <Link href="/newsletter/" className="btn-primary btn-sm hidden min-[1536px]:inline-flex">
              Subscribe
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="min-[1280px]:hidden grid place-items-center w-11 h-11 shrink-0 rounded-lg border border-[#e5ddcb] bg-white/70 hover:border-[#b98a2f] transition-colors"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => { setDrawerOpen((v) => !v); setSearchOpen(false); }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {drawerOpen ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>

          {/* Reading progress */}
          <div
            ref={progressRef}
            aria-hidden="true"
            className="scroll-progress absolute left-0 -bottom-px h-[3px] w-full bg-gradient-to-r from-[#b98a2f] via-[#d9b45b] to-[#0f766e]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Search overlay panel */}
        {searchOpen && (
          <div
            ref={searchPanelRef}
            id="site-search-panel"
            role="dialog"
            aria-label="Site search"
            onKeyDown={trapSearchTab}
            className="search-overlay max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-t border-[#e5ddcb] bg-white/95 backdrop-blur shadow-2xl"
          >
            <div className="header-wrap py-5 sm:py-6">
              <form action="/search/" method="get" role="search" className="flex flex-col gap-3 max-w-3xl min-[560px]:flex-row min-[560px]:flex-wrap">
                <label className="sr-only" htmlFor="header-search-q">Search guides, topics and places</label>
                <input
                  ref={searchInputRef}
                  id="header-search-q"
                  name="q"
                  type="search"
                  placeholder="Search: stamp duty, rental yield, conveyancing"
                  className="min-h-12 flex-1 min-w-0 basis-auto min-[560px]:basis-56 rounded-xl border border-[#e5ddcb] bg-white px-4 py-3 text-base"
                />
                <button type="submit" className="btn-primary">Search</button>
                <button
                  type="button"
                  onClick={() => { setSearchOpen(false); searchBtnRef.current?.focus(); }}
                  className="btn-ghost"
                >
                  Close
                </button>
              </form>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#b98a2f]">Popular searches</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <Link key={term} href={`/search/?q=${encodeURIComponent(term)}`} className="chip">
                    {term}
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                <Link href="/calculators/" className="text-[#0f766e] hover:underline">Calculators</Link>
                <Link href="/glossary/" className="text-[#0f766e] hover:underline">Glossary</Link>
                <Link href="/resources/" className="text-[#0f766e] hover:underline">Guide library</Link>
                {countries.map((c) => (
                  <Link key={c.slug} href={`/${c.slug}/`} className="text-[#0f766e] hover:underline">{c.short} hub</Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile drawer */}
        {drawerOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="drawer-panel min-[1280px]:hidden border-t border-[#e5ddcb] bg-white max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain"
          >
            <div className="header-wrap py-4">
              <form action="/search/" method="get" role="search" className="flex gap-2 mb-4">
                <label className="sr-only" htmlFor="mobile-search-q">Search guides</label>
                <input
                  id="mobile-search-q"
                  name="q"
                  type="search"
                  placeholder="Search guides and topics"
                  className="min-h-12 flex-1 min-w-0 rounded-xl border border-[#e5ddcb] px-4 py-2.5 text-base"
                />
                <button type="submit" className="btn-primary btn-sm">Search</button>
              </form>

              <ul className="divide-y divide-[#e5ddcb]/70">
                {navItems.map((item, i) => {
                  const cat = item.categorySlug ? categories.find((c) => c.slug === item.categorySlug) : undefined;
                  const expanded = accordion === item.label;
                  return (
                    <li key={item.label} className="drawer-item" style={{ animationDelay: `${i * 35}ms` }}>
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className="flex min-h-12 flex-1 items-center py-3 px-2 rounded-lg font-semibold hover:bg-[#f7f2e9] hover:text-[#b98a2f] transition-colors"
                        >
                          {item.label}
                        </Link>
                        {cat && (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={`mobile-sub-${cat.slug}`}
                            aria-label={`${expanded ? "Hide" : "Show"} ${item.label} subtopics`}
                            onClick={() => setAccordion(expanded ? null : item.label)}
                            className="grid place-items-center w-11 h-11 shrink-0 rounded-lg border border-[#e5ddcb] hover:border-[#b98a2f] transition-colors"
                          >
                            <svg
                              className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                              viewBox="0 0 12 12" aria-hidden="true"
                            >
                              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </button>
                        )}
                      </div>
                      {cat && expanded && (
                        <ul id={`mobile-sub-${cat.slug}`} className="accordion-panel pb-3 pl-2 grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-4">
                          {cat.subcategories.slice(0, 12).map((s) => (
                            <li key={s.slug}>
                              <Link href={`/${cat.slug}/${s.slug}/`} className="flex min-h-11 items-center py-2 px-2 text-sm text-[#24344a] rounded hover:bg-[#f7f2e9] hover:text-[#b98a2f]">
                                {s.name}
                              </Link>
                            </li>
                          ))}
                          <li className="min-[480px]:col-span-2">
                            <Link href={`/${cat.slug}/`} className="flex min-h-11 items-center py-2 px-2 text-sm font-semibold text-[#b98a2f]">
                              View all {cat.name} →
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#b98a2f]">Country edition</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => pickCountry("")}
                  aria-pressed={country === ""}
                  className={`chip justify-center ${country === "" ? "border-[#b98a2f] text-[#b98a2f]" : ""}`}
                >
                  Global
                </button>
                {countries.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => pickCountry(c.slug)}
                    aria-pressed={country === c.slug}
                    className={`chip justify-center ${country === c.slug ? "border-[#b98a2f] text-[#b98a2f]" : ""}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 pb-2">
                <Link href="/calculators/" className="chip">Calculators</Link>
                <Link href="/glossary/" className="chip">Glossary</Link>
                <Link href="/research/" className="chip">Research</Link>
                <Link href="/newsletter/" className="btn-primary btn-sm flex-1 justify-center min-w-40">
                  Get the weekly briefing
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
