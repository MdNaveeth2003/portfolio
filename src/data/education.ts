import type { TimelineEntry } from "@/types/content";

/** Newest first. Copy a block to add a qualification. */
export const education: TimelineEntry[] = [
  {
    title: "MSc in Artificial Intelligence",
    organisation: "Asia Pacific University of Technology & Innovation (APU)",
    location: "Kuala Lumpur, Malaysia",
    start: "Dec 2025",
    end: "Dec 2026",
    points: [
      "Dual degree with De Montfort University (DMU), United Kingdom.",
      "TODO: Add your grade or CGPA if you want it shown.",
    ],
    tagsLabel: "Coursework",
    tags: [
      "Deep Learning",
      "Natural Language Processing",
      "Pattern Recognition",
      "Computational Intelligence and Optimisation",
      "Research Methodology",
    ],
  },
  {
    title: "B.Tech in Computer Science and Engineering",
    organisation: "B.S. Abdur Rahman Crescent Institute of Science & Technology",
    location: "Chennai, India",
    start: "2021",
    end: "2025",
    points: [
      "Final-year project: image forgery detection using deep learning.",
      "TODO: Add your grade or CGPA if you want it shown.",
    ],
    tagsLabel: "Coursework",
    tags: ["TODO: Add relevant modules"],
  },
];
