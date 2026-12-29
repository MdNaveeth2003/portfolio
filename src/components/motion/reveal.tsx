"use client";

import * as m from "motion/react-m";
import { revealVariants } from "@/config/motion";

/** Fades content in the first time it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={`reveal ${className}`}
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </m.div>
  );
}
