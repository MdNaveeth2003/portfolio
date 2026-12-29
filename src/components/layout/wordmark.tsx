"use client";

import { useEffect, useRef } from "react";

/**
 * The name set across the footer. Letters grow wider and heavier near the
 * mouse, using the font's own width and weight settings. When it first scrolls
 * into view, a single wave runs through it, so touch screens get it too.
 */
export function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...el.querySelectorAll<HTMLElement>("[data-letter]")];
    const now = letters.map(() => 0);
    let centres: number[] = [];
    let goal: number | null = null;
    let wave: number | null = null;
    let frame = 0;
    let last = 0;
    const reach = () => el.offsetWidth * 0.2;

    const measure = () => {
      const left = el.getBoundingClientRect().left;
      centres = letters.map((l) => {
        const b = l.getBoundingClientRect();
        return b.left - left + b.width / 2;
      });
    };
    const step = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      if (wave !== null) {
        wave += dt * el.offsetWidth * 0.9;
        if (wave > el.offsetWidth + reach()) wave = null;
      }
      const at = goal ?? wave;
      let busy = wave !== null;
      letters.forEach((l, i) => {
        const want = at === null ? 0 : Math.max(0, 1 - Math.abs(centres[i] - at) / reach());
        const next = now[i] + (want - now[i]) * Math.min(1, dt * 9);
        if (Math.abs(want - next) > 0.004) busy = true;
        now[i] = next;
        l.style.fontStretch = `${100 + next * 25}%`;
        l.style.fontWeight = String(Math.round(400 + next * 300));
        l.style.opacity = String(0.42 + next * 0.58);
      });
      frame = busy ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal = e.clientX - el.getBoundingClientRect().left;
      wake();
    };
    const leave = () => {
      goal = null;
      wake();
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        wave = -reach();
        wake();
        seen.disconnect();
      },
      { threshold: 0.6 },
    );
    const size = new ResizeObserver(() => !frame && measure());
    measure();
    size.observe(el);
    seen.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="@container select-none font-display">
      <div className="flex justify-between text-[9.3cqw] leading-none tracking-tight">
        {[...text].map((ch, i) =>
          ch === " " ? (
            <span key={i} className="w-[0.22em]" />
          ) : (
            <span key={i} data-letter className="opacity-[0.42] motion-reduce:opacity-80">
              {ch}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
