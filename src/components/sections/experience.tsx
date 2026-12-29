import { Section } from "@/components/ui/section";
import { TimelineList } from "@/components/ui/timeline-list";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="!pb-10">
      <TimelineList entries={experience} />
    </Section>
  );
}
