"use client";

import { useRef } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { maxTilt, transitions } from "@/config/motion";

/** Turns its content slightly towards the mouse. Does nothing on touch. */
export function Tilt({ children, label }: { children: React.ReactNode; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, transitions.tilt);
  const rotateY = useSpring(y, transitions.tilt);

  const tagX = useMotionValue(0);
  const tagY = useMotionValue(0);
  const followX = useSpring(tagX, transitions.follow);
  const followY = useSpring(tagY, transitions.follow);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    ref.current.style.setProperty("--mx", `${px * 100}%`);
    ref.current.style.setProperty("--my", `${py * 100}%`);
    tagX.set(e.clientX - box.left);
    tagY.set(e.clientY - box.top);
    if (reduced) return;
    x.set((0.5 - py) * maxTilt);
    y.set((px - 0.5) * maxTilt);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <div ref={ref} className="relative" onPointerMove={move} onPointerLeave={leave} style={{ perspective: 900 }}>
      <m.div style={{ rotateX, rotateY }} className="relative">
        {children}
        <div aria-hidden className="cover-light pointer-events-none absolute inset-0 rounded-xl" />
      </m.div>
      {label && (
        <m.span
          aria-hidden
          style={{ x: followX, y: followY }}
          className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(hover:hover)]:block"
        >
          <span className="block -translate-x-1/2 -translate-y-1/2 scale-50 rounded-full bg-paper px-4 py-2.5 text-[0.95rem] font-semibold text-ink opacity-0 transition duration-300 ease-out-soft group-hover:scale-100 group-hover:opacity-100">
            {label}
          </span>
        </m.span>
      )}
    </div>
  );
}
