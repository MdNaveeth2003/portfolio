import { Section } from "@/components/ui/section";
import { TimelineList } from "@/components/ui/timeline-list";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education" title="Education" className="!pt-10">
      <TimelineList entries={education} />
    </Section>
  );
}
