import { MapPin } from "lucide-react";
import { LitText } from "@/components/motion/lit-text";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { about, site } from "@/data/site";

export function About() {
  return (
    <Section id="about" title="Results that lead to a decision">
      <LitText
        text={about.statement}
        className="display mb-16 max-w-5xl !leading-[1.16] text-[clamp(1.6rem,1rem+2.6vw,3.1rem)] font-semibold [font-stretch:110%] sm:mb-24"
      />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal className="space-y-5 text-lg">
          {about.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{about.objective}</p>
          <p className="flex items-start gap-2.5 text-mist">
            <MapPin size={20} aria-hidden className="mt-1 flex-none" />
            <span>
              {site.location}. {site.availability}.
            </span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="text-xl">How I approach a problem</h3>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {about.approach.map((a) => (
              <div key={a.title} className="group/row py-5 transition-[padding] duration-500 ease-out-soft hover:pl-4">
                <dt className="font-semibold transition-colors duration-300 group-hover/row:text-marigold">{a.title}</dt>
                <dd className="mt-1 text-mist">{a.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
