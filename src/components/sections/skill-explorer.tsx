"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "motion/react";

type ProjectView = { slug: string; title: string; color: string };
type SkillView = { name: string; projects: ProjectView[] };
type Group = { title: string; skills: SkillView[] };
type Line = { skill: string; slug: string; color: string; d: string };
type Focus = { kind: "skill" | "project"; id: string } | null;

/**
 * Skills on the left, projects on the right, joined by lines on wide screens.
 * On smaller screens a chosen skill lists its projects underneath instead.
 */
export function SkillExplorer({ groups, projects }: { groups: Group[]; projects: ProjectView[] }) {
  const root = useRef<HTMLDivElement>(null);
  const shown = useInView(root, { once: true, amount: 0.15 });
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<Focus>(null);
  const [map, setMap] = useState<{ w: number; h: number; lines: Line[] }>({ w: 0, h: 0, lines: [] });
  const focus: Focus = hover ?? (open ? { kind: "skill", id: open } : null);

  // Measure where each skill and project sits, and again whenever that changes
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 64rem)");
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!wide.matches) return setMap((m) => (m.lines.length ? { w: 0, h: 0, lines: [] } : m));
      const lines: Line[] = [];
      for (const chip of el.querySelectorAll<HTMLElement>("[data-skill]")) {
        const a = chip.getBoundingClientRect();
        const skill = groups.flatMap((g) => g.skills).find((s) => s.name === chip.dataset.skill);
        for (const p of skill?.projects ?? []) {
          const row = el.querySelector(`[data-project="${p.slug}"]`)?.getBoundingClientRect();
          if (!row) continue;
          const x1 = a.right - box.left;
          const y1 = a.top + a.height / 2 - box.top;
          const x2 = row.left - box.left;
          const y2 = row.top + row.height / 2 - box.top;
          const bend = Math.max(60, (x2 - x1) * 0.5);
          lines.push({
            skill: skill!.name,
            slug: p.slug,
            color: p.color,
            d: `M${x1.toFixed(1)} ${y1.toFixed(1)}C${(x1 + bend).toFixed(1)} ${y1.toFixed(1)} ${(x2 - bend).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          });
        }
      }
      setMap({ w: box.width, h: box.height, lines });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [groups]);

  const lineOn = (l: Line) => focus && (focus.kind === "skill" ? l.skill === focus.id : l.slug === focus.id);
  const skillOff = (s: SkillView) =>
    focus && (focus.kind === "skill" ? s.name !== focus.id : !s.projects.some((p) => p.slug === focus.id));
  const projectOff = (p: ProjectView) =>
    focus &&
    (focus.kind === "project"
      ? p.slug !== focus.id
      : !groups.some((g) => g.skills.some((s) => s.name === focus.id && s.projects.some((q) => q.slug === p.slug))));

  return (
    <div
      ref={root}
      data-shown={shown}
      className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-40"
      onPointerLeave={() => setHover(null)}
    >
      {map.w > 0 && (
        <svg aria-hidden className="pointer-events-none absolute inset-0" width={map.w} height={map.h} viewBox={`0 0 ${map.w} ${map.h}`}>
          {map.lines.map((l, i) => (
            <path
              key={`${l.skill}-${l.slug}`}
              d={l.d}
              pathLength={1}
              className="link-path"
              stroke={l.color}
              strokeWidth={lineOn(l) ? 2.5 : 1.25}
              opacity={focus ? (lineOn(l) ? 1 : 0.05) : 0.3}
              style={{ transitionDelay: `${i * 28}ms, 0ms, 0ms` }}
            />
          ))}
        </svg>
      )}

      <div className="relative space-y-9">
        {groups.map((group) => {
          const selected = group.skills.find((s) => s.name === open);
          return (
            <div key={group.title}>
              <h3 className="mb-3.5 text-lg [font-stretch:108%]">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) =>
                  skill.projects.length ? (
                    <li key={skill.name}>
                      <button
                        type="button"
                        data-skill={skill.name}
                        aria-pressed={open === skill.name}
                        onClick={() => setOpen(open === skill.name ? null : skill.name)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setHover({ kind: "skill", id: skill.name })}
                        className={`flex min-h-11 items-center gap-2.5 rounded-xl bg-[#1b3652] px-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.1)] transition-[background,color,opacity,transform] duration-300 hover:-translate-y-0.5 hover:bg-line aria-pressed:bg-paper aria-pressed:text-ink ${skillOff(skill) && open !== skill.name ? "lg:bg-[#13293f] lg:text-[#7f97ac] lg:[&_.skill-dot]:opacity-30" : ""}`}
                      >
                        {skill.name}
                        <span className="flex gap-1" aria-hidden>
                          {skill.projects.map((p, k) => (
                            <span
                              key={p.slug}
                              className="skill-dot"
                              style={{ background: p.color, transitionDelay: shown ? `${i * 45 + k * 70}ms` : undefined }}
                            />
                          ))}
                        </span>
                        <span className="sr-only">
                          , {skill.projects.length} {skill.projects.length === 1 ? "project" : "projects"}
                        </span>
                      </button>
                    </li>
                  ) : (
                    <li key={skill.name} className="flex min-h-11 items-center rounded-xl px-3 text-mist lg:bg-[#11263b]">
                      {skill.name}
                    </li>
                  ),
                )}
              </ul>
              {selected && (
                <div className="settle mt-4 rounded-xl bg-ink p-4 sm:p-5 lg:hidden">
                  <p className="text-mist">Projects using {selected.name}</p>
                  <ul className="mt-1.5">
                    {selected.projects.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-2.5 py-1.5 font-medium">
                          <span aria-hidden className="size-2.5 flex-none rounded-full" style={{ background: p.color }} />
                          <span className="link-line">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ul aria-label="Projects using these skills" className="relative hidden flex-col justify-around gap-3 lg:flex">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              data-project={p.slug}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover({ kind: "project", id: p.slug })}
              onFocus={() => setHover({ kind: "project", id: p.slug })}
              onBlur={() => setHover(null)}
              className={`flex items-center gap-3 rounded-xl border-l-[3px] bg-[#142b42] px-4 py-3.5 font-medium leading-snug transition-[opacity,background,transform] duration-300 hover:translate-x-1 hover:bg-line ${projectOff(p) ? "text-[#7f97ac]" : ""}`}
              style={{ borderColor: p.color }}
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
