import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { InView } from "@/components/motion/in-view";
import { categories } from "@/data/categories";
import type { ProjectCardData } from "@/lib/content";
import { ProjectCover } from "./project-cover";
import { Tilt } from "./tilt";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="group flex h-full flex-col">
      <Tilt label="Open case study">
        <Link href={href} tabIndex={-1} aria-hidden className="block">
          <InView>
            <ProjectCover project={project} sizes="(min-width: 48rem) 36rem, 92vw" />
          </InView>
        </Link>
      </Tilt>
      <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[0.95rem]">
        {project.categories.map((c) => (
          <li key={c} className="flex items-center gap-2" style={{ color: categories[c].color }}>
            <span aria-hidden className="size-2 rounded-full bg-current" />
            {categories[c].label}
          </li>
        ))}
      </ul>
      <h3 className="mt-2 text-2xl leading-tight [font-stretch:114%] sm:text-[1.75rem]">
        <Link href={href} className="transition-colors hover:text-marigold">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2.5 text-mist">{project.summary}</p>
      <p className="mt-3 text-[0.95rem]">
        <span className="sr-only">Built with </span>
        {project.stack.join(", ")}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-3">
        <Link href={href} className="py-2.5 font-semibold text-marigold" aria-label={`View details: ${project.title}`}>
          <span className="link-line">View details</span>
        </Link>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-2.5 font-medium text-mist transition-colors hover:text-paper"
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
          >
            <FaGithub size={18} aria-hidden /> GitHub
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 py-2.5 font-medium text-mist transition-colors hover:text-paper"
            aria-label={`${project.title} live demo (opens in a new tab)`}
          >
            <ArrowUpRight size={18} aria-hidden /> Live demo
          </a>
        )}
      </div>
    </article>
  );
}
