import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  const item =
    "grid size-12 place-items-center rounded-lg text-mist transition-colors duration-300 hover:bg-raised hover:text-paper";
  return (
    <div className={`flex gap-1 ${className}`}>
      <a className={item} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)">
        <FaLinkedinIn size={20} aria-hidden />
      </a>
      <a className={item} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)">
        <FaGithub size={21} aria-hidden />
      </a>
    </div>
  );
}
