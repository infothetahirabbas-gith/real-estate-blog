"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { categories, navItems } from "@/data/taxonomy";
import { countries } from "@/data/countries";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState("");
  useEffect(() => { setCountry(localStorage.getItem("country") || ""); }, []);
  const pick = (v: string) => { setCountry(v); localStorage.setItem("country", v); };
  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-black/10">
      <div className="bg-[#0d1b2a] text-[#f7f2e9] text-xs">
        <div className="wrap flex items-center justify-between py-1.5 gap-3">
          <p className="truncate">Independent real estate knowledge for the USA, UK, Canada and Australia. No hype, no invented numbers.</p>
          <Link href="/newsletter/" className="hidden sm:inline font-semibold text-[#d9b45b] hover:underline">Free weekly briefing</Link>
        </div>
      </div>
      <div className="bg-[#fffdf8]/95 backdrop-blur border-b border-[#e5ddcb]">
        <div className="wrap flex items-center gap-3 py-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={`${brand.name} home`}>
            <span className="grid place-items-center w-10 h-10 rounded-lg bg-[#0d1b2a] text-[#d9b45b] font-display text-xl font-bold">P</span>
            <span className="leading-tight">
              <span className="font-display text-xl font-bold block">{brand.name}</span>
              <span className="text-[11px] uppercase tracking-widest text-[#5b6b7a]">Real Estate Knowledge</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1 ml-4 flex-1">
            {navItems.map((item) => {
              const cat = categories.find((c) => c.slug === item.categorySlug);
              return (
                <div key={item.label} className="group/nav relative">
                  <Link href={item.href} className="px-2.5 py-2 rounded-md text-sm font-semibold hover:bg-[#f7f2e9] hover:text-[#b98a2f] inline-flex items-center gap-1">
                    {item.label}{cat ? <span aria-hidden="true" className="text-[10px]">▾</span> : null}
                  </Link>
                  {cat && (
                    <div className="mega absolute left-0 top-full pt-2 w-[34rem] max-w-[90vw]">
                      <div className="rounded-2xl border border-[#e5ddcb] bg-white shadow-2xl p-5 grid grid-cols-2 gap-x-6 gap-y-1">
                        <p className="col-span-2 font-display text-lg font-bold mb-1">{cat.name}</p>
                        {cat.subcategories.slice(0, 10).map((s) => (
                          <Link key={s.slug} href={`/${cat.slug}/${s.slug}/`} className="text-sm py-1 text-[#24344a] hover:text-[#b98a2f] hover:translate-x-0.5 transition-transform">{s.name}</Link>
                        ))}
                        <div className="col-span-2 mt-3 pt-3 border-t border-[#e5ddcb] flex flex-wrap gap-3 text-sm font-semibold">
                          <Link href={`/${cat.slug}/`} className="text-[#b98a2f] hover:underline">View all {cat.name}</Link>
                          {countries.map((c) => (
                            <Link key={c.slug} href={`/${c.slug}/`} className="text-[#0f766e] hover:underline">{c.short}</Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="country-select">Country edition</label>
            <select id="country-select" value={country} onChange={(e) => { pick(e.target.value); if (e.target.value) window.location.href = `/${e.target.value}/`; }}
              className="hidden md:block text-sm border border-[#e5ddcb] rounded-lg px-2 py-2 bg-white">
              <option value="">Global edition</option>
              {countries.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
            <Link href="/search/" aria-label="Search" className="grid place-items-center w-10 h-10 rounded-lg border border-[#e5ddcb] hover:border-[#b98a2f] text-lg">⌕</Link>
            <Link href="/newsletter/" className="hidden md:inline-block bg-[#b98a2f] hover:bg-[#9a7424] text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors">Subscribe</Link>
            <button className="xl:hidden grid place-items-center w-10 h-10 rounded-lg border border-[#e5ddcb]" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="xl:hidden border-t border-[#e5ddcb] bg-white max-h-[75vh] overflow-auto">
            <div className="wrap py-3 grid sm:grid-cols-2 gap-1">
              {navItems.map((i) => <Link key={i.label} href={i.href} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg font-semibold hover:bg-[#f7f2e9]">{i.label}</Link>)}
              {countries.map((c) => <Link key={c.slug} href={`/${c.slug}/`} onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg text-[#0f766e] font-semibold hover:bg-[#f7f2e9]">{c.name} hub</Link>)}
              <Link href="/calculators/" onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg font-semibold hover:bg-[#f7f2e9]">Calculators</Link>
              <Link href="/glossary/" onClick={() => setOpen(false)} className="py-2.5 px-3 rounded-lg font-semibold hover:bg-[#f7f2e9]">Glossary</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
