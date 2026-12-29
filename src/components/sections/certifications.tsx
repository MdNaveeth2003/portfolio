import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";
import { credentials } from "@/data/credentials";
import { canShow } from "@/lib/content";
import type { CredentialKind } from "@/types/content";

const headings: Record<CredentialKind, string> = {
  Certification: "Certifications",
  "Online course": "Online courses",
  "Academic achievement": "Academic achievements",
  Competition: "Competitions",
  Award: "Awards",
  Publication: "Publications",
};

export function Certifications() {
  const visible = credentials.filter((c) => canShow(c.title));
  const kinds = (Object.keys(headings) as CredentialKind[]).filter((k) => visible.some((c) => c.kind === k));
  const onlyCertificates = kinds.length === 1 && kinds[0] === "Certification";
  return (
    <Section
      id="certifications"
      title={onlyCertificates ? "Certifications" : "Certifications and achievements"}
      className="sheet"
    >
      <div className="space-y-12">
        {kinds.map((kind) => (
          <Reveal key={kind}>
            {!onlyCertificates && <h3 className="mb-3 text-xl">{headings[kind]}</h3>}
            <ul className="divide-y divide-line border-y border-line">
              {visible
                .filter((c) => c.kind === kind)
                .map((c) => (
                  <li key={c.title} className="cert grid items-baseline gap-x-8 gap-y-0.5 py-6 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_4rem]">
                    <p className="font-display text-xl font-semibold [font-stretch:110%]">
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-line">
                          {c.title}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Text>{c.title}</Text>
                      )}
                    </p>
                    <p className="text-mist">{c.issuer}</p>
                    <p className="text-mist sm:text-right">{c.date}</p>
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
