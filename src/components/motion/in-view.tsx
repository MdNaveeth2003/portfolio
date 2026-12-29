"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

/** Sets data-shown once its content is on screen. The CSS does the rest. */
export function InView({
  children,
  className,
  as: Tag = "div",
  id,
  amount = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "h1" | "h2";
  id?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement & HTMLHeadingElement>(null);
  const shown = useInView(ref, { once: true, amount });
  return (
    <Tag ref={ref} id={id} className={className} data-shown={shown}>
      {children}
    </Tag>
  );
}
