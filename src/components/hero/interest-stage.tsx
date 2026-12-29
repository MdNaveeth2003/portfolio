"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Pause, Play } from "lucide-react";
import { hero, ease } from "@/config/motion";
import { interests } from "@/data/site";
import { PointField } from "./point-field";

type Stage = { index: number; playing: boolean; select: (i: number) => void; toggle: () => void };
const StageContext = createContext<Stage | null>(null);
const useStage = () => useContext(StageContext)!;

/** Keeps the headline, the points and the controls on the same interest. */
export function InterestStage({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [wantsPlay, setWantsPlay] = useState(true);
  const playing = wantsPlay && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % interests.length), hero.interval);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const select = (i: number) => {
    setIndex(i);
    setWantsPlay(false);
  };
  return (
    <StageContext value={{ index, playing, select, toggle: () => setWantsPlay((p) => !p) }}>{children}</StageContext>
  );
}

export function InterestHeadline({ lead }: { lead: string }) {
  const { index } = useStage();
  const current = interests[index];
  return (
    <p className="text-[clamp(1.2rem,1rem+0.9vw,1.6rem)] font-medium leading-snug">
      <span className="sr-only">
        {lead} {interests.map((i) => i.label).join(", ")}.
      </span>
      <span aria-hidden>
        {lead}{" "}
        <span className="grid overflow-hidden">
          <AnimatePresence initial={false}>
            <m.span
              key={current.label}
              className="col-start-1 row-start-1 whitespace-nowrap font-semibold"
              style={{ color: current.color }}
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              exit={{ y: "-105%" }}
              transition={{ duration: 0.6, ease }}
            >
              {current.label}
            </m.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}

export function InterestField() {
  const { index, playing } = useStage();
  return <PointField shape={interests[index].shape} paused={!playing} />;
}

export function InterestControls() {
  const { index, playing, select, toggle } = useStage();
  return (
    <div className="glass flex items-stretch rounded-xl p-1" role="group" aria-label="Change the animation">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause animation" : "Play animation"}
        className="grid min-h-11 w-11 flex-none place-items-center rounded-lg text-mist transition-colors hover:text-paper motion-reduce:hidden"
      >
        {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
      </button>
      {interests.map((interest, i) => (
        <button
          key={interest.label}
          type="button"
          aria-pressed={i === index}
          onClick={() => select(i)}
          className="group relative min-h-11 min-w-0 flex-1 rounded-lg px-1 text-sm leading-tight text-mist transition-colors first-letter:uppercase hover:text-paper aria-pressed:text-paper sm:px-2.5"
        >
          <span className="sr-only sm:not-sr-only sm:inline-block sm:first-letter:uppercase">{interest.label}</span>
          <span className="absolute inset-x-1.5 top-1/2 h-1 -translate-y-1/2 sm:inset-x-2 sm:bottom-1 sm:top-auto sm:h-0.5 sm:translate-y-0 overflow-hidden rounded-full bg-line">
            {i === index && (
              <span
                key={`${index}-${playing}`}
                className="block h-full origin-left"
                style={{
                  background: interest.color,
                  animation: playing ? `fill ${hero.interval}ms linear both` : undefined,
                }}
              />
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
