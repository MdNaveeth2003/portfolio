"use client";

import { useRef } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { magnet } from "@/config/motion";

/** Pulls a button gently towards the mouse. Does nothing on touch. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, magnet.spring);
  const sy = useSpring(y, magnet.spring);
  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * magnet.pull);
    y.set((e.clientY - box.top - box.height / 2) * magnet.pull);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <span ref={ref} className="inline-block" onPointerMove={move} onPointerLeave={leave}>
      <m.span className="inline-block" style={{ x: sx, y: sy }}>
        {children}
      </m.span>
    </span>
  );
}
