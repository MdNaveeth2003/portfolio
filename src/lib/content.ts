import { projects } from "@/data/projects";
import type { Project } from "@/types/content";

/** Placeholders are shown locally, or anywhere SHOW_PLACEHOLDERS is "true". */
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.SHOW_PLACEHOLDERS === "true";

export const isTodo = (text: string) => text.trimStart().startsWith("TODO:");
export const stripTodo = (text: string) => text.trimStart().replace(/^TODO:\s*/, "");

/** True when this text may be shown in the current environment. */
export const canShow = (text: string) => showPlaceholders || !isTodo(text);

/** Featured projects first, otherwise in the order they are written. */
export function getProjects(): Project[] {
  const seen = new Set<string>();
  for (const { slug, title } of projects) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      throw new Error(`"${title}": the slug "${slug}" must be lowercase words joined by hyphens.`);
    if (seen.has(slug)) throw new Error(`Two projects use the slug "${slug}". Each one must be different.`);
    seen.add(slug);
  }
  return projects
    .filter((p) => canShow(p.title))
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

/** The only project fields sent to the browser for the gallery. */
export type ProjectCardData = Pick<
  Project,
  "slug" | "title" | "summary" | "categories" | "year" | "context" | "stack" | "thumbnail" | "cover" | "githubUrl" | "demoUrl"
>;

export const toCard = (p: Project): ProjectCardData => ({
  slug: p.slug,
  title: p.title,
  summary: p.summary,
  categories: p.categories,
  year: p.year,
  context: p.context,
  stack: p.stack,
  thumbnail: p.thumbnail,
  cover: p.cover,
  githubUrl: p.githubUrl,
  demoUrl: p.demoUrl,
});

/** What a large showcase panel needs on top of the normal card. */
export type ShowcaseData = ProjectCardData & {
  problem: string;
  figures: { value: string; label: string }[];
  screenshot?: Project["caseStudy"]["screenshots"][number];
};

/** Featured projects with real figures get a large panel, up to `max` of them. */
export function getShowcase(max: number): ShowcaseData[] {
  return getProjects()
    .filter((p) => p.featured && p.caseStudy.results.figures?.length && !isTodo(p.caseStudy.problem[0] ?? "TODO:"))
    .slice(0, max)
    .map((p) => ({
      ...toCard(p),
      problem: p.caseStudy.problem[0],
      figures: p.caseStudy.results.figures!.slice(0, 3),
      screenshot: p.caseStudy.screenshots[0],
    }));
}
