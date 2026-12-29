"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { ease } from "@/config/motion";

/** Counts up to a figure such as "£934,885" or "98.52%" when it appears. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!el || !shown || reduced || !match) return;
    const [, before, digits, after] = match;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const end = Number(digits.replace(/,/g, ""));
    const format = new Intl.NumberFormat("en-GB", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: digits.includes(","),
    });
    const run = animate(0, end, {
      duration: 1.5,
      ease,
      onUpdate: (v) => (el.textContent = before + format.format(v) + after),
      onComplete: () => (el.textContent = value),
    });
    return () => {
      run.stop();
      el.textContent = value;
    };
  }, [shown, reduced, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
