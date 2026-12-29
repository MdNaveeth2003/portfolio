"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { CountUp } from "@/components/motion/count-up";
import { InView } from "@/components/motion/in-view";
import { Magnetic } from "@/components/motion/magnetic";
import { Parallax } from "@/components/motion/parallax";
import { categories } from "@/data/categories";
import type { ShowcaseData } from "@/lib/content";
import { ProjectCover } from "./project-cover";
import { Tilt } from "./tilt";

/** Large panels for the strongest projects. Each one slides over the last. */
export function Showcase({ projects }: { projects: ShowcaseData[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ul ref={ref} className="space-y-8 lg:space-y-14">
      {projects.map((p, i) => (
        <Panel key={p.slug} project={p} index={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </ul>
  );
}

function Panel({
  project,
  index,
  total,
  progress,
}: {
  project: ShowcaseData;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const reduced = useReducedMotion();
  const last = index === total - 1;
  const scale = useTransform(progress, [index / total, 1], reduced || last ? [1, 1] : [1, 0.94]);
  const main = categories[project.categories[0]];
  const href = `/projects/${project.slug}`;
  const shot = project.screenshot;

  // A keyboard user can tab back to a panel that is under a later one.
  // Scroll it to where it sits on its own, so the focus is never hidden.
  const uncover = (e: React.FocusEvent<HTMLLIElement>) => {
    const item = e.currentTarget;
    const list = item.parentElement;
    if (!list || !e.target.matches(":focus-visible") || getComputedStyle(item).position !== "sticky") return;
    const gap = parseFloat(getComputedStyle(list.children[1] ?? item).marginTop) || 0;
    const before = [...list.children].slice(0, index).reduce((sum, el) => sum + (el as HTMLElement).offsetHeight + gap, 0);
    window.scrollTo({ top: list.getBoundingClientRect().top + window.scrollY + before - 90, behavior: "instant" });
  };

  return (
    <li onFocus={uncover} className="panel-stick" style={{ "--n": index, "--tint": main.color } as React.CSSProperties}>
      <m.article
        className="panel group grid origin-top gap-8 rounded-[1.75rem] p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:p-10"
        style={{ scale }}
      >
        <div className="flex flex-col lg:order-none">
          <p className="flex items-center gap-2" style={{ color: main.color }}>
            <span aria-hidden className="size-2 rounded-full bg-current" />
            {project.categories.map((c) => categories[c].label).join(", ")}
          </p>
          <h3 className="mt-3 text-[clamp(1.75rem,1.2rem+1.9vw,2.7rem)] leading-[1.06] tracking-tight [font-stretch:118%]">
            <Link href={href} className="transition-colors hover:text-marigold">
              {project.title}
            </Link>
          </h3>
          <dl className="mt-5 space-y-3">
            <div>
              <dt className="font-semibold">The problem</dt>
              <dd className="text-mist">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold">What I built</dt>
              <dd className="text-mist">{project.summary}</dd>
            </div>
          </dl>
          <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-3">
            {project.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[0.95rem] leading-snug text-mist">{f.label}</dt>
                <dd className="font-display text-2xl font-semibold [font-stretch:110%]" style={{ color: main.color }}>
                  <CountUp value={f.value} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5">
            <span className="sr-only">Built with </span>
            {project.stack.join(", ")}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <Magnetic>
              <Link href={href} className="btn btn-solid" aria-label={`Read the case study: ${project.title}`}>
                Read the case study
                <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line" aria-label={`${project.title} on GitHub (opens in a new tab)`}>
                <FaGithub size={18} aria-hidden /> GitHub
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line" aria-label={`${project.title} live demo (opens in a new tab)`}>
                <ArrowUpRight size={18} aria-hidden /> Live demo
              </a>
            )}
          </div>
        </div>

        <div className="self-center max-lg:order-first">
          <Tilt label="Open case study">
            <Link href={href} tabIndex={-1} aria-hidden className={`relative block ${shot ? "pb-[12%] pl-0 pr-[4%]" : ""}`}>
              <InView>
                <ProjectCover project={project} sizes="(min-width: 64rem) 36rem, 88vw" />
              </InView>
              {shot && (
                <div className="absolute bottom-0 right-0 w-[62%]">
                  <Parallax distance={18}>
                    <Image
                      src={shot.src}
                      alt=""
                      width={shot.width}
                      height={shot.height}
                      sizes="(min-width: 64rem) 24rem, 55vw"
                      className="aspect-[16/10] w-full rounded-lg object-cover object-top shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)] ring-1 ring-white/20"
                    />
                  </Parallax>
                </div>
              )}
            </Link>
          </Tilt>
        </div>
      </m.article>
    </li>
  );
}
