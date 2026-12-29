import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/skills";
import { categories } from "@/data/categories";
import { getProjects } from "@/lib/content";
import { SkillExplorer } from "./skill-explorer";

export function Skills() {
  const all = getProjects();
  const projects = all.map((p) => ({ slug: p.slug, title: p.title, color: categories[p.categories[0]].color }));
  const groups = skillGroups.map((g) => ({
    title: g.title,
    skills: g.skills.map(({ name }) => ({
      name,
      projects: projects.filter((_, i) => [...all[i].stack, ...(all[i].methods ?? [])].includes(name)),
    })),
  }));
  return (
    <Section
      id="skills"
      title="Skills, with the work behind them"
      intro="Every dot and line leads to a project that uses the skill. Point at a skill or a project, or select it, to follow the connections."
      className="sheet"
    >
      <SkillExplorer groups={groups} projects={projects} />
    </Section>
  );
}
