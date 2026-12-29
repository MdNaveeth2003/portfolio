import type { Credential } from "@/types/content";

/**
 * Certifications, courses, awards, competitions and publications.
 * `kind` decides the group. A group appears once it has a finished entry.
 * Add `url` to link to the certificate or paper.
 */
export const credentials: Credential[] = [
  { kind: "Certification", title: "Data Science with GenAI", issuer: "Besant Technologies", date: "2025" },
  { kind: "Certification", title: "Apache Hadoop", issuer: "Infosys Springboard", date: "2024" },
  { kind: "Certification", title: "Full Stack Development", issuer: "CodeTantra", date: "2024" },
  { kind: "Online course", title: "TODO: Course name", issuer: "Provider", date: "Year" },
  { kind: "Academic achievement", title: "TODO: Achievement", issuer: "University", date: "Year" },
  { kind: "Competition", title: "TODO: Competition and result", issuer: "Organiser", date: "Year" },
  { kind: "Award", title: "TODO: Award", issuer: "Awarded by", date: "Year" },
  { kind: "Publication", title: "TODO: Paper title, once accepted", issuer: "Conference or journal", date: "Year" },
];
