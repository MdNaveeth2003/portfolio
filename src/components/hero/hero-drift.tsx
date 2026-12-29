"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/** The introduction trails behind the points as you scroll away. */
export function HeroDrift({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], reduced ? [0, 0] : [0, 110]);
  return <m.div style={{ y }}>{children}</m.div>;
}
