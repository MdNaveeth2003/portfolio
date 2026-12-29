# Mohamed Naveeth M: portfolio

Built with Next.js, React, TypeScript, Tailwind CSS and Motion. Hosted on Vercel.

- **Set it up and put it online:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- **Add projects, experience, certificates and your resume:** [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Downloads the packages the site needs. Once per computer. |
| `npm run dev` | Runs the site at http://localhost:3000 and updates as you edit |
| `npm run check:content` | Lists unfinished placeholders and missing pictures |
| `npm run check` | Checks content, code and types, then does a full build |
| `npm start` | Runs the finished build exactly as visitors see it |

## Where things are

```text
src/
  data/         Everything you edit: projects, skills, experience, education...
  types/        The shape each piece of content must have
  app/          Pages, contact API, SEO files, global styles
  components/   layout, hero, sections, projects, motion, ui
  config/       Animation timings
  lib/          Resume check, GitHub, SEO, form rules
  assets/fonts/ Archivo and Figtree fonts (SIL Open Font License)
public/
  resume.pdf    The file behind the "Download resume" button
  images/projects/
docs/           Guides
scripts/        Content checker
```
