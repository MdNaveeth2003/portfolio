import "server-only";
import { site } from "@/data/site";
import { selectedRepos } from "@/data/github";

export type RepoView = { name: string; url: string; description: string; languages: string[]; updated?: string };
export type ContributionDay = { date: string; count: number };
export type Contributions = { total: number; weeks: ContributionDay[][] };

const token = process.env.GITHUB_TOKEN;
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(token && { Authorization: `Bearer ${token}` }),
};
const cache = { next: { revalidate: 3600 } };

/** The list in data/github.ts always shows. GitHub only adds the last update. */
export async function getRepos(): Promise<RepoView[]> {
  const base: RepoView[] = selectedRepos.map((r) => ({ ...r, url: `${site.github}/${r.name}` }));
  try {
    const res = await fetch(`https://api.github.com/users/${site.githubUsername}/repos?per_page=100`, {
      headers,
      ...cache,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return base;
    const live = (await res.json()) as { name: string; pushed_at: string }[];
    return base.map((r) => ({ ...r, updated: live.find((l) => l.name === r.name)?.pushed_at }));
  } catch {
    return base;
  }
}

/** Needs GITHUB_TOKEN, which never leaves the server. Returns null without it. */
export async function getContributions(): Promise<Contributions | null> {
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`,
        variables: { login: site.githubUsername },
      }),
      ...cache,
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number }[] }) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
      ),
    };
  } catch {
    return null;
  }
}
