"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/site";

/** Two glow colours for each section. The background blends between them. */
const moods: Record<string, [string, string]> = {
  about: ["#3f6f9a", "#544278"],
  skills: ["#a3adf7", "#5cc8c2"],
  projects: ["#f2b84b", "#5cc8c2"],
  experience: ["#5cc8c2", "#544278"],
  education: ["#a3adf7", "#295c7a"],
  certifications: ["#f2b84b", "#544278"],
  github: ["#9bd07a", "#295c7a"],
  contact: ["#5cc8c2", "#f2b84b"],
};
const DOTS = 26;

/** The slow colour behind the page, and the dot grid that follows the mouse. */
export function Ambient() {
  const pathname = usePathname();
  const glow = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    const paint = (id?: string) => {
      const [a, b] = moods[id ?? ""] ?? ["#295c7a", "#544278"];
      el.style.setProperty("--amb-a", a);
      el.style.setProperty("--amb-b", b);
    };
    paint();
    if (pathname !== "/") return;
    const active = new Set<string>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) active.add(e.target.id);
          else active.delete(e.target.id);
        }
        paint([...active].pop());
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    });
    return () => watcher.disconnect();
  }, [pathname]);

  useEffect(() => {
    const el = dots.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const goal = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;
    const step = () => {
      at.x += (goal.x - at.x) * 0.16;
      at.y += (goal.y - at.y) * 0.16;
      const x = Math.round(at.x);
      const y = Math.round(at.y);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Shift the pattern back, so the dots stay still while the light moves
      el.style.backgroundPosition = `${-x % DOTS}px ${-y % DOTS}px`;
      const moving = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > 0.6;
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      goal.x = e.clientX;
      goal.y = e.clientY;
      if (el.dataset.on !== "true") {
        at.x = goal.x;
        at.y = goal.y;
        el.dataset.on = "true";
      }
      frame ||= requestAnimationFrame(step);
    };
    const leave = () => {
      el.dataset.on = "false";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={glow} aria-hidden className="ambient" />
      <div ref={dots} aria-hidden className="dot-light" />
    </>
  );
}
