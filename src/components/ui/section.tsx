import { InView } from "@/components/motion/in-view";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "./words";

export function Section({
  id,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 lg:py-32 ${className}`}>
      <div className="shell">
        <div className="mb-10 max-w-4xl sm:mb-16">
          <InView as="h2" id={`${id}-title`} className="display text-[clamp(2.2rem,1.2rem+4vw,4.6rem)]">
            <Words text={title} />
          </InView>
          {intro && (
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-2xl text-lg text-mist sm:text-xl">{intro}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
