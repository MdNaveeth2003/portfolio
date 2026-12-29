import { FaGithub } from "react-icons/fa6";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";
import { getContributions, getRepos } from "@/lib/github";

const month = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export async function GitHub() {
  const [repos, activity] = await Promise.all([getRepos(), getContributions()]);
  const peak = Math.max(1, ...(activity?.weeks.flat().map((d) => d.count) ?? [1]));
  return (
    <Section id="github" title="Code on GitHub" intro="Read the code, the tests and the notes behind the projects.">
      <ul className="grid gap-5 md:grid-cols-2">
        {repos.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-ink/50 p-7 transition-[border-color,background,transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-leaf/60 hover:bg-deep hover:shadow-[0_30px_60px_-35px_rgb(155_208_122/0.55)]"
              >
                <h3 className="text-xl transition-colors [font-stretch:108%] [overflow-wrap:anywhere] group-hover:text-leaf">
                  {r.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </h3>
                <p className="mt-2 text-mist">{r.description}</p>
                <p className="mt-auto flex flex-wrap justify-between gap-x-6 pt-5 text-[0.95rem]">
                  <span>{r.languages.join(", ")}</span>
                  {r.updated && <span className="text-mist">Updated {month(r.updated)}</span>}
                </p>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      {activity && (
        <Reveal className="mt-10">
          <p>{activity.total.toLocaleString("en-GB")} contributions in the last year</p>
          <div
            className="mt-3 flex gap-[3px] overflow-x-auto pb-2"
            role="img"
            aria-label={`Calendar of ${activity.total} GitHub contributions in the last year`}
          >
            {activity.weeks.map((w) => (
              <div key={w[0].date} className="flex flex-col gap-[3px]">
                {w.map((d) => (
                  <span
                    key={d.date}
                    title={`${d.date}: ${d.count}`}
                    className="size-[0.7rem] rounded-[2px]"
                    style={{
                      background: d.count
                        ? `color-mix(in srgb, var(--color-leaf) ${Math.round(35 + (d.count / peak) * 65)}%, var(--color-raised))`
                        : "var(--color-raised)",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      )}
      <Reveal className="mt-10">
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <FaGithub size={18} aria-hidden /> Visit my GitHub profile
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Reveal>
    </Section>
  );
}
