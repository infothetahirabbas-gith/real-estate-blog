import { brand } from "@/config/brand";

/**
 * Property Atlas logo system (working brand, config-driven rename).
 * Mark: gold roofline with a keystone compass diamond over three
 * buildings, deep ink ground. Variants: mark only, horizontal
 * lockup for light and dark surfaces. Animated roof and window
 * glow respect prefers-reduced-motion via globals.css.
 * Static files: /logo.svg, /logo-dark.svg, /logo-mark.svg,
 * /favicon.svg plus the PNG icon set in site.webmanifest.
 */
export function LogoMark({ className = "w-11 h-11", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`logo-mark shrink-0 ${className}`} role="img" aria-label={title || `${brand.name} logo`}>
      <defs>
        <linearGradient id="pa-mark-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#13293f" />
          <stop offset="100%" stopColor="#0d1b2a" />
        </linearGradient>
        <linearGradient id="pa-mark-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b98a2f" />
          <stop offset="55%" stopColor="#f3dfa0" />
          <stop offset="100%" stopColor="#d9b45b" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#pa-mark-bg)" />
      <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#d9b45b" strokeOpacity="0.5" strokeWidth="2" />
      <g className="logo-roof">
        <path d="M10 27 L32 12 L54 27" fill="none" stroke="url(#pa-mark-gold)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 12 L36 19 L32 23 L28 19 Z" fill="#d9b45b" />
      </g>
      <rect x="17" y="33" width="9" height="19" rx="1.5" fill="#f7f2e9" fillOpacity="0.92" />
      <rect x="28" y="28" width="10" height="24" rx="1.5" fill="#f7f2e9" />
      <rect x="40" y="36" width="8" height="16" rx="1.5" fill="#f7f2e9" fillOpacity="0.8" />
      <rect className="win" x="31" y="32" width="4" height="5" fill="#d9b45b" />
      <rect className="win" x="19.5" y="37" width="4" height="5" fill="#d9b45b" style={{ animationDelay: "0.7s" }} />
      <rect className="win" x="31" y="41" width="4" height="5" fill="#0f766e" style={{ animationDelay: "1.4s" }} />
    </svg>
  );
}

export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <LogoMark className={compact ? "h-10 w-10" : "h-11 w-11"} />
      <span className="min-w-0 leading-tight">
        <span className={`font-display block truncate text-base font-bold min-[420px]:text-lg sm:text-xl ${dark ? "text-white" : ""}`}>
          {brand.name}
        </span>
        <span className={`hidden text-[10px] uppercase tracking-[0.18em] sm:block ${dark ? "text-[#a9bccd]" : "text-[#5b6b7a]"}`}>
          Real Estate Knowledge
        </span>
      </span>
    </span>
  );
}
