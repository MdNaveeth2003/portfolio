import { FileDown, Mail } from "lucide-react";
import type { ResumeLink } from "@/lib/resume";

export function ResumeButton({ resume, className = "" }: { resume: ResumeLink; className?: string }) {
  const Icon = resume.ready ? FileDown : Mail;
  return (
    <a className={`btn ${className}`} href={resume.href} download={resume.download}>
      <Icon size={18} aria-hidden className={resume.ready ? "nudge-down" : ""} />
      {resume.label}
    </a>
  );
}
