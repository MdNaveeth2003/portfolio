"use client";

import { useRef } from "react";
import { useInView, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

/** Lights up when the line reaches it. */
export function TimelineNode() {
  const ref = useRef<HTMLSpanElement>(null);
  const lit = useInView(ref, { margin: "0px 0px -40% 0px" });
  return (
    <span
      ref={ref}
      aria-hidden
      data-lit={lit}
      className="node absolute -left-8 top-2 size-3 rounded-full bg-line ring-4 ring-ink sm:-left-12"
    />
  );
}

/** A line that draws itself beside the entries as you scroll. */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol ref={ref} className="relative space-y-14 pl-8 sm:pl-12">
      <li aria-hidden role="presentation" className="absolute inset-y-2 left-[5px] w-0.5 list-none rounded-full bg-line">
        <m.span className="block h-full origin-top rounded-full bg-marigold" style={{ scaleY }} />
      </li>
      {children}
    </ol>
  );
}
