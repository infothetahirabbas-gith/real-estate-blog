"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Animated counter for verified counts only (topic hubs, subtopics,
 * countries, calculators). Callers pass real numbers derived from
 * site data; nothing here invents a figure. Reduced-motion and
 * no-IntersectionObserver cases show the final value instantly.
 */
export default function Counter({
  value,
  label,
  suffix = "",
  prefix = "",
  duration = 1300,
  className = "",
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setN(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - start) / duration);
          setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <div ref={ref} className={`text-center ${className}`}>
      <p className="font-display text-[clamp(1.9rem,8vw,2.25rem)] md:text-5xl font-bold gold-text" aria-hidden="true">
        {prefix}
        {n.toLocaleString("en-GB")}
        {suffix}
      </p>
      <p className="sr-only">
        {prefix}
        {value.toLocaleString("en-GB")}
        {suffix} {label}
      </p>
      <p className="text-xs uppercase tracking-widest text-[#a9bccd] mt-1" aria-hidden="true">
        {label}
      </p>
    </div>
  );
}
