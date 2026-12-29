import { PageTransition } from "@/components/motion/page-transition";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { InView } from "@/components/motion/in-view";
import { Words } from "@/components/ui/words";
import { getProjects, toCard } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const description = "Machine learning, deep learning and data analytics projects by Mohamed Naveeth M, each with a full case study.";
export const metadata = pageMetadata({ title: "Projects", description, path: "/projects" });

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="shell pb-28 pt-36">
        <InView as="h1" className="display text-[clamp(2.6rem,1.4rem+4.6vw,5.4rem)]">
          <Words text="All projects" />
        </InView>
        <p className="mb-12 mt-4 max-w-2xl text-lg text-mist">
          Filter by category, or open a project to read its case study.
        </p>
        {/* The card titles are h3, so keep the heading order intact */}
        <h2 className="sr-only">Project list</h2>
        <ProjectGallery projects={getProjects().map(toCard)} />
      </div>
    </PageTransition>
  );
}
