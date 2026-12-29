import type { CategoryId, CoverId } from "@/types/content";

/** Category names, colours and the illustration used when a project has none. */
export const categories: Record<
  CategoryId,
  { label: string; color: string; hex: string; cover: CoverId }
> = {
  "data-analytics": { label: "Data analytics", color: "var(--color-marigold)", hex: "#f2b84b", cover: "bars" },
  "machine-learning": { label: "Machine learning", color: "var(--color-sea)", hex: "#5cc8c2", cover: "histogram" },
  "deep-learning": { label: "Deep learning", color: "var(--color-iris)", hex: "#a3adf7", cover: "network" },
  "artificial-intelligence": { label: "Artificial intelligence", color: "var(--color-rose)", hex: "#f09ab8", cover: "network" },
  "software-development": { label: "Software development", color: "var(--color-leaf)", hex: "#9bd07a", cover: "code" },
  "data-engineering": { label: "Data engineering", color: "var(--color-coral)", hex: "#f08a6b", cover: "pipeline" },
};
