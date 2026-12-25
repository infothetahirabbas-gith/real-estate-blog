"use client";
import { useEffect, useRef } from "react";

type Variant = "up" | "left" | "right" | "scale" | "blur";
const variantClass: Record<Variant, string> = {
  up: "",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
  blur: "reveal-blur",
};

/**
 * Scroll reveal wrapper. Transform and opacity only, so it never
 * shifts layout. Content is visible without JavaScript: the hidden
 * state only applies once JS marks the element reveal-ready, and
 * reduced-motion users see content instantly.
 * Use delay (ms) or index for stagger inside a grid.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  index,
  variant = "up",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  index?: number;
  variant?: Variant;
  as?: "div" | "section" | "article" | "li" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const stagger = delay + (index !== undefined ? Math.min(index, 8) * 70 : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      el.classList.add("in");
      return;
    }
    el.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal ${variantClass[variant]} ${className}`.trim()}
      style={stagger ? ({ "--reveal-delay": `${stagger}ms` } as React.CSSProperties) : undefined}
    >
      <noscript>
        <style>{".reveal{opacity:1 !important;transform:none !important;filter:none !important}"}</style>
      </noscript>
      {children}
    </Tag>
  );
}
