import type { SelectedRepo } from "@/types/content";

/** Repositories shown in the GitHub section, in this order. */
export const selectedRepos: SelectedRepo[] = [
  {
    name: "customer-retention-analytics",
    description: "Which good customers a retailer is losing and what they were worth. PostgreSQL, Python and Power BI.",
    languages: ["Python", "SQL"],
  },
  {
    name: "inventory-reorder-planner",
    description: "An Excel planner for 3,780 products, tested against what actually sold.",
    languages: ["Python", "SQL"],
  },
  {
    name: "complaint-operations-dashboard",
    description: "Who answers customers late, across 1.86 million real complaints. PostgreSQL and Power BI.",
    languages: ["Python", "SQL"],
  },
];
