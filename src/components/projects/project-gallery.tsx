"use client";

import { startTransition, useState, ViewTransition } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { categories } from "@/data/categories";
import type { ProjectCardData, ShowcaseData } from "@/lib/content";
import type { CategoryId } from "@/types/content";
import { ProjectCard } from "./project-card";
import { Showcase } from "./showcase";

/**
 * Filter buttons and the projects. With "All" chosen, the showcase panels come
 * first and the grid holds the rest. Any other filter shows every match as a card.
 */
export function ProjectGallery({
  projects,
  showcase = [],
  limit,
}: {
  projects: ProjectCardData[];
  showcase?: ShowcaseData[];
  limit?: number;
}) {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const used = (Object.keys(categories) as CategoryId[]).filter((c) => projects.some((p) => p.categories.includes(c)));
  const matches = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
  const panels = filter === "all" ? showcase : [];
  const cards = matches.filter((p) => !panels.some((s) => s.slug === p.slug));
  const shown = limit ? cards.slice(0, limit) : cards;

  const options = [
    { id: "all" as const, label: "All", count: projects.length, color: "var(--color-paper)" },
    ...used.map((id) => ({
      id,
      label: categories[id].label,
      count: projects.filter((p) => p.categories.includes(id)).length,
      color: categories[id].color,
    })),
  ];

  return (
    <>
      <Reveal className="mb-10">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={filter === o.id}
              onClick={() => startTransition(() => setFilter(o.id))}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 transition-colors duration-300 hover:border-mist aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-ink"
            >
              <span aria-hidden className="size-2.5 rounded-full" style={{ background: o.id === "all" ? "currentColor" : o.color }} />
              {o.label}
              <span className="opacity-70">{o.count}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {matches.length} {matches.length === 1 ? "project" : "projects"} shown
        </p>
      </Reveal>
      {panels.length > 0 && (
        <div className="mb-20 lg:mb-28">
          <Showcase projects={panels} />
        </div>
      )}
      <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {shown.map((p, i) => (
          <ViewTransition key={p.slug} enter="shuffle-in" exit="shuffle-out" update="shuffle" default="none">
            <li>
              <Reveal className="h-full" delay={(i % 2) * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            </li>
          </ViewTransition>
        ))}
      </ul>
      {shown.length < cards.length && (
        <div className="mt-14">
          <Link href="/projects" className="btn btn-line">
            See all {projects.length} projects
          </Link>
        </div>
      )}
    </>
  );
}
