import { MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MailField } from "@/components/hero/mail-field";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";
import { showPlaceholders } from "@/lib/content";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";

/** The form appears only when an email service is really connected. */
const formReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

export function Contact() {
  const row = "flex items-center gap-3.5 py-2.5";
  return (
    <Section
      id="contact"
      title="Hiring? Let's talk"
      intro={`${site.availability}. Tell me about the role and I'll reply by email.`}
      className="relative isolate overflow-clip"
    >
      <div aria-hidden className="glow-box to-bottom">
        <div
          className="glow glow-b -bottom-1/2 -right-1/4 size-[52rem]"
          style={{ background: "radial-gradient(closest-side, rgb(41 92 122 / 0.5), transparent)" }}
        />
      </div>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <CopyEmail email={site.email} />
          <ul className={`mt-6 ${formReady ? "" : "flex flex-wrap gap-x-10"}`}>
            {site.phone && (
              <li>
                <a className={`${row} transition-colors hover:text-marigold`} href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  <Phone size={19} aria-hidden /> {site.phone}
                </a>
              </li>
            )}
            <li>
              <a className={`${row} transition-colors hover:text-marigold`} href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn size={19} aria-hidden /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className={`${row} transition-colors hover:text-marigold`} href={site.github} target="_blank" rel="noopener noreferrer">
                <FaGithub size={19} aria-hidden /> GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li className={`${row} text-mist`}>
              <MapPin size={19} aria-hidden /> {site.location}
            </li>
          </ul>
          {!formReady && showPlaceholders && (
            <p className="todo mt-8 max-w-xl">
              To do: the contact form is off because no email service is connected. Follow &ldquo;Contact form&rdquo; in
              docs/DEPLOYMENT.md. Visitors do not see this note.
            </p>
          )}
        </Reveal>
        {formReady ? (
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        ) : (
          <div className="aspect-[16/10] w-full lg:-mt-40">
            <MailField />
          </div>
        )}
      </div>
    </Section>
  );
}
