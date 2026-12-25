"use client";
import { useEffect, useRef, useState } from "react";
export default function Counter({ value, label }: { value: number; label: string }) {
  const [n, setN] = useState(0); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const start = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t - start) / 1200); setN(Math.round(value * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [value]);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl md:text-5xl font-bold gold-text">{n}</p>
      <p className="text-xs uppercase tracking-widest text-[#a9bccd] mt-1">{label}</p>
    </div>
  );
}
