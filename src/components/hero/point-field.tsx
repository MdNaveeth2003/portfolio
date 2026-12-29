"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/config/motion";
import { buildShapes, palette, type ShapeName, type Target } from "./shapes";

/**
 * A field of points that rearranges itself into the current shape and moves
 * away from the pointer. It stops drawing when it is off screen or paused.
 */
export function PointField({ shape, paused }: { shape: ShapeName; paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ shape, paused, changed: true, wake: () => {} });

  useEffect(() => {
    state.current.shape = shape;
    state.current.paused = paused;
    state.current.changed = true;
    state.current.wake();
  }, [shape, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s = state.current;
    const target: Target = { x: 0, y: 0, c: 0, r: 1 };
    let n = 0;
    let shapes = buildShapes(1);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let since = 0; // seconds since the last shape change
    let onScreen = true;
    let lineAlpha = 0;
    const pointer = { x: -1e4, y: -1e4 };
    const lean = { x: 0, y: 0 }; // follows the mouse slowly, for depth
    const ripple = { x: 0, y: 0, age: 9 };

    // Each colour is drawn once as a soft glowing dot, then stamped
    const SPRITE = 48;
    const sprites = palette.map((colour) => {
      const c = document.createElement("canvas");
      c.width = c.height = SPRITE;
      const g = c.getContext("2d")!;
      const half = SPRITE / 2;
      const glow = g.createRadialGradient(half, half, 0, half, half, half);
      glow.addColorStop(0, `${colour}70`);
      glow.addColorStop(0.45, `${colour}1c`);
      glow.addColorStop(1, `${colour}00`);
      g.fillStyle = glow;
      g.fillRect(0, 0, SPRITE, SPRITE);
      g.fillStyle = colour;
      g.beginPath();
      g.arc(half, half, SPRITE * 0.16, 0, 6.2832);
      g.fill();
      return c;
    });

    const setup = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = window.innerWidth < 768 ? hero.points.mobile : hero.points.desktop;
      if (count !== n) {
        n = count;
        shapes = buildShapes(n);
        px = Float32Array.from({ length: n }, () => Math.random() * width);
        py = Float32Array.from({ length: n }, () => Math.random() * height);
        vx = new Float32Array(n);
        vy = new Float32Array(n);
      }
      s.changed = true;
      wake();
    };

    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000 || 0.016, 0.034);
      last = now;
      const jump = still.matches;
      if (s.changed) {
        since = 0;
        s.changed = false;
      }
      since += dt;
      if (!s.paused && !jump) clock += dt;

      const current = shapes[s.shape];
      const pad = 10;
      const w = width - pad * 2;
      const h = height - pad * 2;
      const wantLines = current.lines.length ? 1 : 0;
      lineAlpha = jump ? wantLines : lineAlpha + (wantLines - lineAlpha) * Math.min(1, dt * (wantLines ? 2.2 : 9));

      ctx.clearRect(0, 0, width, height);
      if (lineAlpha > 0.01) {
        ctx.strokeStyle = `rgba(127,151,172,${0.2 * lineAlpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const [a, b, c, d] of shapes.network.lines) {
          ctx.moveTo(pad + a * w, pad + b * h);
          ctx.lineTo(pad + c * w, pad + d * h);
        }
        ctx.stroke();
      }

      const size = Math.min(3, Math.max(1.5, Math.min(w, h) * 0.0046));
      const near = pointer.x > -1e3;
      lean.x += ((near ? pointer.x / width - 0.5 : 0) - lean.x) * Math.min(1, dt * 4);
      lean.y += ((near ? pointer.y / height - 0.5 : 0) - lean.y) * Math.min(1, dt * 4);
      ripple.age += dt;
      const front = ripple.age * 620;
      for (let i = 0; i < n; i++) {
        current.at(i, clock, target);
        // A little idle drift keeps the still shapes alive
        const float = current.flows || jump ? 0 : 2.2;
        const tx = pad + target.x * w + Math.sin(clock * 0.9 + i) * float;
        const ty = pad + target.y * h + Math.cos(clock * 0.8 + i * 1.7) * float;
        if (jump) {
          px[i] = tx;
          py[i] = ty;
        } else {
          const wrapped = current.flows && since > 1.5 && Math.abs(tx - px[i]) > w * 0.5;
          if (wrapped) {
            px[i] = tx;
            py[i] = ty;
            vx[i] = vy[i] = 0;
          }
          const stiffness = since > 1.4 ? 60 : 16 + (i % 9) * 3;
          let ax = (tx - px[i]) * stiffness;
          let ay = (ty - py[i]) * stiffness;
          const dx = px[i] - pointer.x;
          const dy = py[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 8100) {
            const d = Math.sqrt(d2) || 1;
            const push = (1 - d / 90) * 5200;
            ax += (dx / d) * push;
            ay += (dy / d) * push;
          }
          if (ripple.age < 1.6) {
            const rx = px[i] - ripple.x;
            const ry = py[i] - ripple.y;
            const rd = Math.hypot(rx, ry) || 1;
            if (Math.abs(rd - front) < 46) {
              const kick = 5200 * (1 - ripple.age / 1.6);
              ax += (rx / rd) * kick;
              ay += (ry / rd) * kick;
            }
          }
          const damp = Math.exp(-dt * (since > 1.4 ? 12 : 7));
          vx[i] = (vx[i] + ax * dt) * damp;
          vy[i] = (vy[i] + ay * dt) * damp;
          px[i] += vx[i] * dt;
          py[i] += vy[i] * dt;
        }
        // Nearer points are larger, brighter and shift more with the mouse
        const depth = (i * 0.618) % 1;
        const s2 = size * target.r * (0.72 + depth * 0.62) * 6.25;
        ctx.globalAlpha = 0.62 + depth * 0.38;
        ctx.drawImage(
          sprites[target.c],
          px[i] - lean.x * depth * 26 - s2 / 2,
          py[i] - lean.y * depth * 26 - s2 / 2,
          s2,
          s2,
        );
      }
      ctx.globalAlpha = 1;
      const settling = since < 2.5 || pointer.x > -1e3 || ripple.age < 2.2;
      if (onScreen && !document.hidden && !jump && (!s.paused || settling)) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!frame && width) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    s.wake = wake;

    const area = canvas.closest("section") ?? canvas;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      wake();
    };
    const press = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      ripple.x = e.clientX - box.left;
      ripple.y = e.clientY - box.top;
      ripple.age = 0;
      wake();
    };
    const leave = () => {
      pointer.x = pointer.y = -1e4;
      s.changed = s.paused;
    };
    const visibility = () => !document.hidden && wake();
    const screen = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) wake();
    });
    const size = new ResizeObserver(setup);

    area.addEventListener("pointermove", move as EventListener);
    area.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", press);
    document.addEventListener("visibilitychange", visibility);
    still.addEventListener("change", wake);
    screen.observe(canvas);
    size.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move as EventListener);
      area.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", press);
      document.removeEventListener("visibilitychange", visibility);
      still.removeEventListener("change", wake);
      screen.disconnect();
      size.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="block size-full" />;
}
