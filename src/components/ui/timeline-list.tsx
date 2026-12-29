import { Reveal } from "@/components/motion/reveal";
import { canShow } from "@/lib/content";
import type { TimelineEntry } from "@/types/content";
import { Text } from "./text";
import { TimelineNode, TimelineRail } from "./timeline";

export function TimelineList({ entries }: { entries: TimelineEntry[] }) {
  return (
    <TimelineRail>
      {entries
        .filter((e) => canShow(e.title))
        .map((e) => {
          const points = e.points.filter(canShow);
          const tags = (e.tags ?? []).filter(canShow);
          return (
            <li key={`${e.title}-${e.organisation}`} className="relative">
              <TimelineNode />
              <Reveal className="grid gap-x-10 gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
                <div>
                  <p className="text-mist">
                    {e.start} to {e.end}
                  </p>
                  <h3 className="mt-1 text-2xl leading-tight [font-stretch:114%] sm:text-3xl">
                    <Text>{e.title}</Text>
                  </h3>
                  <p className="mt-2">{e.organisation}</p>
                  {e.location && <p className="text-mist">{e.location}</p>}
                </div>
                <div className="lg:pt-7">
                  <ul className="list-disc space-y-2 pl-5 text-lg marker:text-mist">
                    {points.map((p) => (
                      <li key={p}>
                        <Text>{p}</Text>
                      </li>
                    ))}
                  </ul>
                  {tags.length > 0 && (
                    <p className="mt-4 text-mist">
                      {e.tagsLabel}: {tags.map((t, i) => (
                        <span key={t}>
                          {i > 0 && ", "}
                          <Text>{t}</Text>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
    </TimelineRail>
  );
}
