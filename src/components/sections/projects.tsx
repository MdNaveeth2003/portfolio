import { ProjectGallery } from "@/components/projects/project-gallery";
import { Section } from "@/components/ui/section";
import { getProjects, getShowcase, toCard } from "@/lib/content";

/** How many featured projects with results get a large panel. */
const SHOWCASE = 3;
/** Cards shown under the panels before linking to the full list. */
const HOME_LIMIT = 6;

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Open any project to read its case study: the problem, the data, the method and what came out of it."
    >
      <ProjectGallery projects={getProjects().map(toCard)} showcase={getShowcase(SHOWCASE)} limit={HOME_LIMIT} />
    </Section>
  );
}
