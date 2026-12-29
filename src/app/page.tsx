import { PageTransition } from "@/components/motion/page-transition";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { GitHub } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { site } from "@/data/site";
import { getResume } from "@/lib/resume";
import { siteUrl } from "@/lib/seo";

/** Rebuild this page at most once an hour, to refresh the GitHub details. */
export const revalidate = 3600;

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    email: `mailto:${site.email}`,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: site.countryCode },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Asia Pacific University of Technology & Innovation" },
      { "@type": "CollegeOrUniversity", name: "B.S. Abdur Rahman Crescent Institute of Science & Technology" },
    ],
    knowsAbout: ["Machine learning", "Data analytics", "Data engineering", "Software engineering", "Python"],
    sameAs: [site.linkedin, site.github],
  },
};

export default function Home() {
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero resume={getResume()} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <GitHub />
      <Contact />
    </PageTransition>
  );
}
