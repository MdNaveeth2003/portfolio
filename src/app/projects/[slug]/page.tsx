import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PageTransition } from "@/components/motion/page-transition";
import { CountUp } from "@/components/motion/count-up";
import { InView } from "@/components/motion/in-view";
import { Reveal } from "@/components/motion/reveal";
import { Contents } from "@/components/projects/contents";
import { ProjectCover } from "@/components/projects/project-cover";
import { Words } from "@/components/ui/words";
import { Text } from "@/components/ui/text";
import { categories } from "@/data/categories";
import { canShow, getProject, getProjects, showPlaceholders } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: `/projects/${project.slug}` });
}

function Paragraphs({ items }: { items: string[] }) {
  return items.filter(canShow).map((t) => (
    <p key={t}>
      <Text>{t}</Text>
    </p>
  ));
}
function Steps({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`space-y-3 pl-5 marker:text-mist ${ordered ? "list-decimal" : "list-disc"}`}>
      {items.filter(canShow).map((t) => (
        <li key={t} className="pl-1">
          <Text>{t}</Text>
        </li>
      ))}
    </List>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const has = (items: string[]) => items.some(canShow);
  const figures = cs.results.figures ?? [];
  const challenges = cs.challenges.filter((c) => canShow(c.challenge));

  // A section with nothing to say is left out, and out of the contents list
  const sections: { id: string; title: string; show: boolean; body: React.ReactNode }[] = [
    { id: "problem", title: "The problem", show: has(cs.problem), body: <Paragraphs items={cs.problem} /> },
    { id: "objective", title: "Objective", show: has(cs.objective), body: <Paragraphs items={cs.objective} /> },
    {
      id: "data",
      title: "Data",
      show: has(cs.dataset.text),
      body: (
        <>
          <Paragraphs items={cs.dataset.text} />
          {cs.dataset.sourceUrl && (
            <p>
              Source:{" "}
              <a href={cs.dataset.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-line text-marigold">
                {cs.dataset.sourceName ?? cs.dataset.sourceUrl}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          )}
        </>
      ),
    },
    {
      id: "technologies",
      title: "Technologies",
      show: project.stack.length > 0,
      body: (
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="rounded-lg bg-raised px-3.5 py-2 text-base">
              {t}
            </li>
          ))}
        </ul>
      ),
    },
    { id: "method", title: "Method", show: has(cs.methodology), body: <Steps items={cs.methodology} ordered /> },
    { id: "implementation", title: "Implementation", show: has(cs.implementation), body: <Steps items={cs.implementation} /> },
    {
      id: "results",
      title: "Results",
      show: figures.length > 0 || has(cs.results.text),
      body: (
        <>
          {figures.length > 0 && (
            <dl className="mb-6 divide-y divide-line border-y border-line">
              {figures.map((f) => (
                <div key={f.label} className="flex flex-col-reverse gap-x-6 py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:items-baseline">
                  <dt className="text-mist sm:order-2">{f.label}</dt>
                  <dd className="font-display text-3xl font-semibold [font-stretch:112%] sm:order-1"><CountUp value={f.value} /></dd>
                </div>
              ))}
            </dl>
          )}
          <Paragraphs items={cs.results.text} />
        </>
      ),
    },
    {
      id: "screenshots",
      title: "Screenshots",
      show: cs.screenshots.length > 0 || showPlaceholders,
      body: cs.screenshots.length ? (
        <div className="space-y-8">
          {cs.screenshots.map((s) => (
            <figure key={s.src}>
              <a href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${s.caption}`} className="block">
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 64rem) 46rem, 92vw" className="h-auto w-full rounded-lg" />
              </a>
              <figcaption className="mt-3 text-base text-mist">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <Text>TODO: Add screenshots to public/images/projects and list them in projects.ts</Text>
      ),
    },
    {
      id: "challenges",
      title: "Challenges and solutions",
      show: challenges.length > 0,
      body: (
        <dl className="divide-y divide-line border-y border-line">
          {challenges.map((c) => (
            <div key={c.challenge} className="py-5">
              <dt className="font-medium">
                <Text>{c.challenge}</Text>
              </dt>
              <dd className="mt-1.5 text-mist">
                <Text>{c.solution}</Text>
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    { id: "next", title: "What I would do next", show: has(cs.future), body: <Paragraphs items={cs.future} /> },
  ];
  const visible = sections.filter((s) => s.show);

  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];

  return (
    <PageTransition>
      <article className="shell pb-20 pt-28 sm:pt-32">
        <Link href="/#projects" className="inline-flex items-center gap-2 py-2 text-mist transition-colors hover:text-paper">
          <ArrowLeft size={18} aria-hidden /> All projects
        </Link>
        <header className="mt-6 grid items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {project.categories.map((c) => (
                <li key={c} className="flex items-center gap-2" style={{ color: categories[c].color }}>
                  <span aria-hidden className="size-2 rounded-full bg-current" />
                  {categories[c].label}
                </li>
              ))}
            </ul>
            <InView as="h1" className="display mt-4 text-[clamp(2.2rem,1.3rem+3.4vw,4.4rem)]">
              <Words text={project.title} />
            </InView>
            <p className="mt-5 max-w-xl text-lg text-mist">{project.summary}</p>
            <p className="mt-4">
              {project.context}, {project.year}
            </p>
            {(project.githubUrl || project.demoUrl) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                    <FaGithub size={18} aria-hidden /> View code on GitHub
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    Open live demo <ArrowUpRight size={18} aria-hidden className="nudge-side" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
            {showPlaceholders && !project.githubUrl && (
              <p className="mt-6">
                <Text>TODO: Add githubUrl (and demoUrl if there is one) in projects.ts</Text>
              </p>
            )}
          </div>
          <div className="group relative">
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 opacity-30 blur-3xl"
              style={{ background: `radial-gradient(closest-side, ${categories[project.categories[0]].color}, transparent)` }}
            />
            <InView>
              <ProjectCover project={project} sizes="(min-width: 64rem) 34rem, 92vw" priority />
            </InView>
          </div>
        </header>

        <div className="mt-16 grid gap-x-16 lg:mt-24 lg:grid-cols-[14rem_minmax(0,46rem)]">
          <nav aria-label="On this page" className="hidden lg:block">
            <Contents items={visible.map(({ id, title }) => ({ id, title }))} />
          </nav>
          <div className="space-y-16">
            {visible.map((s) => (
              <Reveal key={s.id}>
                <section aria-labelledby={s.id} className="text-lg">
                  <h2 id={s.id} className="mb-4 text-2xl [font-stretch:112%] sm:text-3xl">
                    {s.title}
                  </h2>
                  <div className="space-y-4">{s.body}</div>
                </section>
              </Reveal>
            ))}
          </div>
        </div>

        {next && next.slug !== slug && (
          <Link href={`/projects/${next.slug}`} className="group mt-24 block border-t border-line pt-8">
            <span className="text-mist">Next project</span>
            <span className="display mt-2 block text-[clamp(1.6rem,1.1rem+2.2vw,2.9rem)] font-semibold transition-colors group-hover:text-marigold">
              {next.title}
            </span>
          </Link>
        )}
      </article>
    </PageTransition>
  );
}
