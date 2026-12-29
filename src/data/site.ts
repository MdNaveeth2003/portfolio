/** Your details, used across the whole site. */
export const site = {
  name: "Mohamed Naveeth M",
  initials: "MN",
  headline: "AI, data and software engineering",
  degreeLine: "MSc in Artificial Intelligence, working in",
  intro:
    "I build projects that end in something a person can use, like a call list for a retailer or a reorder planner for a buyer. I'm looking for a role in machine learning, data or software engineering.",
  /** Short proof under the introduction. Each one opens its project. */
  proof: [
    { before: "Traced", figure: "£934,885", after: "of past spending by customers who had gone quiet", slug: "customer-retention-analytics" },
    { before: "Built a reorder planner for", figure: "3,780", after: "products, tested on past sales", slug: "inventory-reorder-planner" },
    { before: "Sorted fresh fruit from rotten with", figure: "98.52%", after: "test accuracy, in a group project", slug: "fruit-freshness-detection" },
  ],
  description:
    "Portfolio of Mohamed Naveeth M, who holds an MSc in Artificial Intelligence. Machine learning, data analytics and software projects, each with a full case study.",
  email: "mdnaveeth23@gmail.com",
  /** Shown in the contact section. Set to "" to hide it. */
  phone: "+91 6379563641",
  location: "Theni, Tamil Nadu, India",
  city: "Theni",
  region: "Tamil Nadu",
  countryCode: "IN",
  availability: "Open to roles across India, especially in Chennai and Bangalore",
  linkedin: "https://www.linkedin.com/in/mohamednaveeth23",
  github: "https://github.com/MdNaveeth2003",
  githubUsername: "MdNaveeth2003",

  /**
   * RESUME: save your PDF as public/resume.pdf and the button becomes
   * "Download resume" on the next build. Until then it reads "Request resume"
   * and opens an email to you.
   */
  resumeFile: "/resume.pdf",
  resumeDownloadName: "Mohamed-Naveeth-M-Resume.pdf",
} as const;

export const about = {
  intro: [
    "I work across the whole life of a project: cleaning the data, building the model or the report, checking it, and writing down what it can and cannot tell you.",
    "My projects cover customer retention, stock planning, traffic forecasting, text moderation and image analysis.",
  ],
  /** The large sentence that lights up as you scroll. */
  statement:
    "The subjects vary, but the question stays the same: what should someone do differently because of this result?",
  approach: [
    {
      title: "Start with the decision",
      text: "Before choosing a method, I work out who will use the answer and what they will do with it.",
    },
    {
      title: "Distrust the data first",
      text: "Duplicates, cancellations and leaks between training and test data can change a conclusion, so I look for them early.",
    },
    {
      title: "Say what doesn't work",
      text: "I write down the limits next to the result. A number is more useful when you know where it stops applying.",
    },
  ],
  objective:
    "My goal is a professional role in AI and machine learning, data, or software engineering, where I can take work from raw data through to something people rely on.",
};

/** The five interests in the hero. `shape` picks what the points draw. */
export const interests = [
  { label: "machine learning", shape: "network", color: "var(--color-sea)" },
  { label: "data science", shape: "clusters", color: "var(--color-iris)" },
  { label: "data analytics", shape: "bars", color: "var(--color-marigold)" },
  { label: "data engineering", shape: "pipeline", color: "var(--color-coral)" },
  { label: "Python and software", shape: "code", color: "var(--color-leaf)" },
] as const;

/** Links in the top menu. `id` is the section's id on the home page. */
export const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;
