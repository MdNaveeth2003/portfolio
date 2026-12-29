import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { HeroDrift } from "@/components/hero/hero-drift";
import { InterestControls, InterestField, InterestHeadline, InterestStage } from "@/components/hero/interest-stage";
import { Magnetic } from "@/components/motion/magnetic";
import { ResumeButton } from "@/components/ui/resume-button";
import { SocialLinks } from "@/components/ui/social-links";
import { site } from "@/data/site";
import type { ResumeLink } from "@/lib/resume";

export function Hero({ resume }: { resume: ResumeLink }) {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section aria-label="Introduction" className="relative isolate overflow-clip pt-24 xl:pt-0">
      <div aria-hidden className="glow-box from-top">
        <div
          className="glow glow-a -right-[10%] -top-[30%] size-[60rem]"
          style={{ background: "radial-gradient(closest-side, rgb(41 92 122 / 0.55), transparent)" }}
        />
        <div
          className="glow glow-b -bottom-[45%] -left-[15%] size-[52rem]"
          style={{ background: "radial-gradient(closest-side, rgb(84 66 120 / 0.4), transparent)" }}
        />
      </div>
      <InterestStage>
        <div className="shell relative flex flex-col pb-10 xl:min-h-[min(100svh,60rem)] xl:pb-3 xl:pt-[clamp(6rem,17svh,10rem)]">
          <HeroDrift>
            <h1 className="display text-[clamp(2.4rem,1.3rem+4.4vw,4.25rem)] xl:text-[min(5rem,10svh)] font-bold">
              <span className="name-line">
                <span style={{ animationDelay: "0.3s" }}>{first}</span>
              </span>{" "}
              <span className="name-line">
                <span style={{ animationDelay: "0.4s" }}>{rest.join(" ")}</span>
              </span>
            </h1>
            <div className="settle mt-5 xl:mt-7" style={{ animationDelay: "0.55s" }}>
              <InterestHeadline lead={site.degreeLine} />
            </div>
            <p className="settle mt-4 max-w-[34rem] text-lg text-mist" style={{ animationDelay: "0.65s" }}>
              {site.intro}
            </p>
            <div className="settle mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.75s" }}>
              <Magnetic>
                <a href="#projects" className="btn btn-solid">
                  View projects
                  <ArrowDown size={18} aria-hidden className="nudge-down" />
                </a>
              </Magnetic>
              <Magnetic>
                <ResumeButton resume={resume} className="btn-line" />
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn btn-line">
                  Contact me
                </a>
              </Magnetic>
              <SocialLinks className="-ml-3 sm:ml-0" />
            </div>
          </HeroDrift>

          <div className="settle mt-8 xl:absolute xl:inset-y-0 xl:right-[max(-5rem,calc((78rem-100vw)/2))] xl:-z-10 xl:mt-0 xl:w-[50%] xl:pb-44 xl:pt-24" style={{ animationDelay: "0.35s" }}>
            <div className="aspect-[5/4] w-full sm:aspect-[16/10] xl:aspect-auto xl:h-full">
              <InterestField />
            </div>
          </div>

          <div className="settle mt-4 grid gap-y-6 xl:mt-auto xl:gap-y-4 xl:pt-4" style={{ animationDelay: "0.85s" }}>
            <div className="xl:ml-auto xl:w-[34rem]">
              <InterestControls />
            </div>
            <ul className="grid gap-x-10 border-t border-line max-lg:divide-y max-lg:divide-line lg:grid-cols-3">
              {site.proof.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group block py-4 xl:py-3.5 text-mist transition-colors duration-300 hover:text-paper"
                  >
                    {p.before}{" "}
                    <strong className="font-display font-semibold text-paper transition-colors duration-300 [font-stretch:112%] group-hover:text-marigold">
                      {p.figure}
                    </strong>{" "}
                    {p.after}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </InterestStage>
    </section>
  );
}
