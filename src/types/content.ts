/**
 * The shape of every piece of content on the site.
 * Any text that starts with "TODO:" is a placeholder. Placeholders show up
 * while you work locally and are hidden on the live site.
 */

export type CategoryId =
  | "data-analytics"
  | "machine-learning"
  | "deep-learning"
  | "artificial-intelligence"
  | "software-development"
  | "data-engineering";

/** Built-in illustrations. Leave `cover` out to get one based on the category. */
export type CoverId =
  | "retention"
  | "inventory"
  | "traffic"
  | "labels"
  | "histogram"
  | "tamper"
  | "bars"
  | "network"
  | "pipeline"
  | "code";

export type Screenshot = {
  /** File inside /public, for example "/images/projects/my-chart.png" */
  src: string;
  /** Describe what the picture shows, for people who cannot see it */
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  /** The page address: /projects/<slug>. Lowercase words joined by hyphens. */
  slug: string;
  title: string;
  /** One or two sentences shown on the card and in search results. */
  summary: string;
  /** One or more. The first one sets the project's colour. */
  categories: CategoryId[];
  /** Featured projects are listed first. */
  featured: boolean;
  year: string;
  /** For example "Personal project" or "Group project, MSc module" */
  context: string;
  /** Tools. Names that match a skill in skills.ts are linked automatically. */
  stack: string[];
  /** Techniques, matched to skills in the same way. */
  methods?: string[];
  /** Your own picture in /public, 16:10. Replaces the illustration. */
  thumbnail?: string;
  cover?: CoverId;
  githubUrl?: string;
  demoUrl?: string;
  caseStudy: {
    problem: string[];
    objective: string[];
    dataset: { text: string[]; sourceName?: string; sourceUrl?: string };
    methodology: string[];
    implementation: string[];
    results: { figures?: { value: string; label: string }[]; text: string[] };
    screenshots: Screenshot[];
    challenges: { challenge: string; solution: string }[];
    future: string[];
  };
};

export type Skill = { name: string };
export type SkillGroup = { title: string; skills: Skill[] };

export type TimelineEntry = {
  title: string;
  organisation: string;
  location?: string;
  start: string;
  end: string;
  points: string[];
  /** Technologies or coursework, shown as a plain list. */
  tags?: string[];
  tagsLabel?: string;
};

export type CredentialKind =
  | "Certification"
  | "Online course"
  | "Academic achievement"
  | "Competition"
  | "Award"
  | "Publication";

export type Credential = {
  kind: CredentialKind;
  title: string;
  issuer: string;
  date: string;
  url?: string;
};

export type SelectedRepo = {
  /** The repository name exactly as it appears on GitHub */
  name: string;
  description: string;
  languages: string[];
};
