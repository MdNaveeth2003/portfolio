import { ViewTransition } from "react";
import Image from "next/image";
import { categories } from "@/data/categories";
import type { Project } from "@/types/content";
import { CoverArt } from "./cover-art";

/** The project's own thumbnail if it has one, otherwise a drawn cover. */
export function ProjectCover({
  project,
  sizes,
  priority = false,
}: {
  project: Pick<Project, "slug" | "categories" | "cover" | "thumbnail">;
  sizes: string;
  priority?: boolean;
}) {
  const main = categories[project.categories[0]];
  return (
    <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-raised">
        {project.thumbnail ? (
          <Image src={project.thumbnail} alt="" fill sizes={sizes} preload={priority} className="object-cover object-top" />
        ) : (
          <CoverArt cover={project.cover ?? main.cover} color={main.hex} />
        )}
      </div>
    </ViewTransition>
  );
}
