<div align="center">
  <img src="public/favicon.svg" alt="SI Logo" width="120" />
  
  # ~ SYED _ IMADULLA
</div>

<br/>

Computer Science undergraduate and Full-Stack Web Developer.

This repository contains my personal portfolio website, designed to act as an engineering workspace and technical specification sheet rather than a conventional marketing portfolio. It reflects my core focus on problem-solving, data structures, and practical software development.

## Design

An engineer's notebook: grid paper, a working terminal, solid card shadows, and dark and light bands with torn edges. The palette is deep petrol, pale mint paper and coral. Every project page uses the same short template: problem, how it works, three decisions with their costs, what broke, how it was tested, and who built it.

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/Home.tsx` |
| All projects | `src/pages/Projects.tsx` |
| Every project page | `src/pages/CaseStudyPage.tsx` |

The text of each project page lives in `src/data/caseStudies.ts`. Project cards, plugins and the full list live in `src/data/projects.ts`. Contact details live in `src/data/site.ts`.

## Local Development

This project is built using **React, TypeScript, and Vite**. 

To run this project locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/syed-imadulla/imadulla.dev.git
   ```
2. Navigate into the directory:
   ```bash
   cd imadulla.dev
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Production Build

```bash
npm run lint
npm run build
```

`npm run build` also writes a finished HTML file for every page (`scripts/prerender.mjs`), so the text is there before JavaScript runs. When you add a page, add it to `src/routes.ts`.

## Deployment

The application is bundled using Vite and can be statically hosted on platforms like Netlify, Vercel, or GitHub Pages by deploying the `dist` directory.

## Contact

- **GitHub:** [github.com/syed-imadulla](https://github.com/syed-imadulla)
- **LinkedIn:** [linkedin.com/in/syed-imadulla](https://www.linkedin.com/in/syed-imadulla)
