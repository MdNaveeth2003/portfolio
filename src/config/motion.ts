import type { Transition, Variants } from "motion/react";

/** Every animation timing on the site. Change the feel from this one file. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const transitions = {
  reveal: { duration: 0.7, ease } satisfies Transition,
  menu: { duration: 0.35, ease } satisfies Transition,
  tilt: { stiffness: 220, damping: 22, mass: 0.6 },
  follow: { stiffness: 320, damping: 30, mass: 0.5 },
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { ...transitions.reveal, delay } }),
};

/** Degrees a project cover turns towards the pointer. */
export const maxTilt = 7;

export const hero = {
  /** Milliseconds each interest stays on screen before the next one */
  interval: 5200,
  points: { desktop: 820, mobile: 320 },
};

/** How far a magnetic button may follow the mouse, as a share of the distance. */
export const magnet = { pull: 0.28, spring: { stiffness: 260, damping: 18, mass: 0.5 } };
