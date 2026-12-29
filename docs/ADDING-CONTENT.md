# Adding content

You only edit files in `src/data` and add pictures to `public`. You never need to touch the components.

After any change: save, look at http://localhost:3000 (with `npm run dev` running), then [push to GitHub](DEPLOYMENT.md#10-updating-the-site). The live site updates by itself.

## Your resume

The "Download resume" button gives visitors `public/resume.pdf`. To update it:

1. On Overleaf, choose New Project, then Upload Project, and upload a zip of `docs/resume/resume.tex`. Or create a blank project and paste the text in.
2. Edit the text and click Recompile.
3. Download the PDF, name it `resume.pdf` and replace the one in `public`.
4. Push.

The PDF is public, and so is the phone number in it. If you delete the PDF, the button changes to "Request resume".

## Add a project

1. Open `src/data/projects.ts`.
2. Go to the end of the file and find the last line, `];`
3. Paste this block just above that line and change the text.

```ts
  {
    slug: "my-new-project",              // page address: /projects/my-new-project
    title: "My new project",
    summary: "One or two sentences on what it does and who it helps.",
    categories: ["machine-learning"],    // one or more, the first sets the colour
    featured: true,                      // featured projects are listed first
    year: "2027",
    context: "Personal project",
    stack: ["Python", "Pandas"],         // spell these as in skills.ts to link them
    methods: ["Machine learning"],       // optional
    thumbnail: "/images/projects/my-new-project.png", // optional
    githubUrl: "https://github.com/MdNaveeth2003/my-new-project",
    demoUrl: "",                         // leave empty if there is no demo
    caseStudy: {
      problem: ["What was wrong, and for whom?"],
      objective: ["What did you set out to do?"],
      dataset: {
        text: ["What the data is and how much of it there is."],
        sourceName: "Dataset name",
        sourceUrl: "https://example.com",
      },
      methodology: ["First step.", "Second step."],
      implementation: ["What you built."],
      results: {
        figures: [{ value: "91%", label: "test accuracy" }],
        text: ["What the result means, and its limits."],
      },
      screenshots: [
        {
          src: "/images/projects/my-new-project-chart.png",
          alt: "What the picture shows, for someone who cannot see it.",
          caption: "Short caption.",
          width: 1200,
          height: 750,
        },
      ],
      challenges: [{ challenge: "What went wrong.", solution: "What you did about it." }],
      future: ["What you would do next."],
    },
  },
```

The card, the filter button, the case-study page, the skill links, the Google sitemap and the LinkedIn preview picture all appear by themselves.

**Categories:** `data-analytics`, `machine-learning`, `deep-learning`, `artificial-intelligence`, `software-development`, `data-engineering`. A filter button appears once a project uses its category.

**Pictures:** put them in `public/images/projects`. In the data file, leave out the word `public`. For `width` and `height`, right-click the picture in Windows, then Properties, then Details. Thumbnails look best at 16:10, such as 1280 by 800. Without a thumbnail you get a drawn cover, and `cover: "bars"` picks which one (the names are in `src/types/content.ts`).

**Not finished yet?** Start a text with `TODO:`, such as `"TODO: add the test score"`. You will see it in pink on your own computer, and visitors will not see it at all. A section with only TODO text is hidden on the live site.

**Large panel or card?** Up to three projects get a large panel at the top. A project qualifies when it has `featured: true` and at least one entry in `figures`. The first screenshot appears in the panel. Everything else is a card. To change the number, edit `SHOWCASE` in `src/components/sections/projects.tsx`. `HOME_LIMIT` in the same file sets how many cards show before the link to the full list.

## Everything else

| To change | Edit | How |
| --- | --- | --- |
| Name, headline, intro, email, phone, location, links | `site.ts` | Change the text between the quotes |
| About section | `site.ts` | The `about` part. `statement` is the large sentence that lights up |
| Three results under the introduction | `site.ts` | The `proof` part. `slug` must match a project |
| Background colour of each section | `src/components/motion/ambient.tsx` | The `moods` list |
| Experience | `experience.ts` | Copy a block, newest first |
| Education | `education.ts` | Copy a block, newest first |
| Certificates, awards, publications | `credentials.ts` | Add a line. `kind` picks the group. Add `url` to link to it |
| Skills | `skills.ts` | Add `{ name: "Docker" }` to a group |
| Repositories shown | `github.ts` | Use the exact repository name |
| Animation timing | `src/config/motion.ts` | Speeds, tilt, button pull, number of points |

## If something breaks

Run `npm run check`. It names the file and line. The usual causes are a missing comma between two blocks, a missing quote mark, or a category that is spelled differently from the list above. If a push has a mistake, Vercel keeps the previous version online, so visitors never see a broken site.
