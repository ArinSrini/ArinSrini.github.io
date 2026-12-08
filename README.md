# arinsrini.github.io

Personal site of **Arindham Srinivasan**: AI systems, research, and life off the clock.

Built with React 19, TypeScript and Vite. A static site with no backend, deployed to GitHub Pages.

## Run it locally

Needs Node.js 20 or newer (`node -v` to check). If `npm run dev` ever complains about a missing native binding,
delete `node_modules` and run `npm install` again.

```bash
npm install      # first time only
npm run dev      # http://localhost:5173
```

In VS Code: open the folder, then **Terminal → New Terminal** and run the two commands above,
or press **F5** and pick “Run site (npm run dev)”.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks and builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally to check it before pushing |

## Edit the content

Almost everything the site says lives in **`src/content.ts`**: the headline, links, threads, case study,
projects, publications, roles, education, sports and places. Change it there; no component needs editing.

- Résumé: replace `public/Arindham-Srinivasan-Resume.pdf` (keep the file name).
- Recommender quotes are written but hidden. Set `showTestimonials: true` in `src/content.ts` once each person
  is happy to be quoted publicly.
- Portrait: the hero's dots come from `public/portrait.png` (one dot per pixel) and resolve into `public/portrait.webp`. To use a different photo:
  ```bash
  pip install rembg pillow numpy
  python scripts/build_portrait.py path/to/photo.jpg 210
  ```

## Contact form

Without setup, the form opens a pre-filled email draft. To have messages land in your inbox instead:

1. Create a free form at [formspree.io](https://formspree.io) and copy its id (the part after `/f/`).
2. In the GitHub repo: **Settings → Secrets and variables → Actions → Variables → New variable**,
   name `FORMSPREE_ID`, value the id.
3. For local testing, put `VITE_FORMSPREE_ID=yourid` in a `.env.local` file (it is git-ignored).

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. To serve at **https://arinsrini.github.io/**, the repository must be named `ArinSrini.github.io`
   (**Settings → General → Repository name**). Under any other name the site is served at
   `https://arinsrini.github.io/<repo-name>/`; the workflow picks the right base path either way.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push to `main`. The first deploy takes about a minute; progress is under the **Actions** tab.

Existing project sites such as `arinsrini.github.io/SmartCine/` keep working alongside it.

## Stack

React · TypeScript · Vite · three.js (particle portrait) · cobe (globe) · Motion (springs) · Lenis (smooth scroll) ·
[Libraries.dev](https://libraries.dev) effects: `thinking-orbs`, `border-beam`, `liquid-gooey` ·
[React Bits](https://reactbits.dev) `GradientText` · Simple Icons ·
Instrument Sans and Geist Mono, self-hosted.

Design notes are in [DESIGN.md](DESIGN.md).
