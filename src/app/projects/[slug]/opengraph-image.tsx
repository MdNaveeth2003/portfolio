import { categories } from "@/data/categories";
import { getProject, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return new Response("Not found", { status: 404 });
  return ogImage({ title: project.title, subtitle: project.summary, colors: project.categories.map((c) => categories[c].hex) });
}
