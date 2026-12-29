import type { SkillGroup } from "@/types/content";

/**
 * Add, rename or delete skills here. There are no ratings on purpose.
 * The dots beside a skill are counted from projects.ts: one dot for each
 * project whose `stack` or `methods` contains exactly the same name.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    skills: [{ name: "Python" }, { name: "SQL" }, { name: "JavaScript" }],
  },
  {
    title: "AI and machine learning",
    skills: [
      { name: "Machine learning" },
      { name: "Deep learning" },
      { name: "CNN" },
      { name: "NLP" },
      { name: "Predictive modelling" },
      { name: "Model evaluation" },
      { name: "scikit-learn" },
      { name: "XGBoost" },
      { name: "PyTorch" },
    ],
  },
  {
    title: "Data analytics",
    skills: [
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Matplotlib" },
      { name: "Seaborn" },
      { name: "Excel" },
      { name: "Power BI" },
      { name: "PostgreSQL" },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "APIs" },
      { name: "Git" },
      { name: "Flask" },
      { name: "Streamlit" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Jupyter Notebook" },
      { name: "Google Colab" },
      { name: "VS Code" },
      { name: "GitHub" },
    ],
  },
];
