# Harikrishna M - Portfolio

A static, single-page portfolio for a Backend Engineer. No backend, database or paid service: all content lives in this repository and the site deploys to GitHub Pages.

**Stack:** React 19, Vite 8, TypeScript 6, Tailwind CSS 4, Motion for React, GSAP (ScrollTrigger), Lucide, Biome (lint + format).
Fonts (Inter, Source Serif 4, JetBrains Mono) are self-hosted via Fontsource, so the site makes no third-party requests at runtime.

> Node.js `^20.19.0` or `>=22.12.0` is required (Vite 8). `.nvmrc` pins `20.19.5`.

## Quick start

```bash
npm install          # install dependencies
npm run dev          # local dev server -> http://localhost:5173
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build locally
npm run check        # Biome: format + lint + organise imports (writes fixes)
npm run ci           # Biome in read-only mode (what CI runs)
npm run typecheck    # TypeScript only
```

## Updating content (no React needed)

Everything professional lives in `src/content/`. Components only render it.

| To change...                      | Edit                        |
| --------------------------------- | --------------------------- |
| Name, title, intro, links, resume | `src/content/profile.ts`    |
| Summary text and headline numbers | `src/content/profile.ts`    |
| Jobs on the career route          | `src/content/experience.ts` |
| Skill groups                      | `src/content/skills.ts`     |
| Project case studies + diagrams   | `src/content/projects.ts`   |
| "Engineering knowledge" tabs      | `src/content/knowledge.ts`  |
| Education and awards              | `src/content/education.ts`  |
| Nav sections                      | `src/content/index.ts`      |

All files are typed (`src/content/types.ts`), so a missing or misspelled field fails the build.

**Add a GitHub link:** append to `links` in `profile.ts`:

```ts
{ id: "github", label: "GitHub", href: "https://github.com/<you>", display: "github.com/<you>" }
```

It then appears in the hero, contact section and the JSON-LD `sameAs` automatically.

**Add a project link:** put `{ label: "Source", href: "https://..." }` in that project's `links` array. Links render only when present.

**Replace the resume:** overwrite `public/Harikrishna_M_Resume.pdf` (keep the filename, or update `profile.resume`).

**Social preview image:** `public/og-image.png` (1200x630) is used for Open Graph / Twitter cards. Replace it any time.

### Content rules this site follows

- Facts and numbers come only from the resume. Do not add metrics you cannot back up.
- Employer work is described at a high level: no customer names, internal URLs or proprietary detail.
- The resume lists the InCred / Algebrik AI achievements once for the whole tenure, without dates; `experience.ts` assigns them to the three stops (InCred, Algebrik SWE, Algebrik Senior) by theme. Adjust if you know the exact timing.

## Deploying to GitHub Pages

The workflow is `.github/workflows/deploy.yml`. It runs on every push to `main`.

1. Push this project to a GitHub repository whose default branch is `main`.
2. In the repository go to **Settings -> Pages -> Build and deployment -> Source** and choose **GitHub Actions**.
3. Push (or run the workflow manually from the **Actions** tab). The site is published when the job finishes.

The workflow derives the base path and site URL from the repository, so nothing is hardcoded:

| Repository name                 | Site URL                               | `VITE_BASE_PATH` |
| ------------------------------- | -------------------------------------- | ---------------- |
| `<owner>.github.io`             | `https://<owner>.github.io/`           | `/`              |
| anything else, e.g. `portfolio` | `https://<owner>.github.io/portfolio/` | `/portfolio/`    |

**Custom domain later?** Add it in Settings -> Pages, then in `deploy.yml` change the `VITE_SITE_URL` line to your domain and `VITE_BASE_PATH` to `/`.

### Configuring the base path manually

Two build-time variables (see `.env.example`):

- `VITE_BASE_PATH` - `/` or `/repo-name/`. Controls asset URLs, the resume link and routing.
- `VITE_SITE_URL` - absolute origin without a trailing slash, e.g. `https://<owner>.github.io`. Used for the canonical URL, Open Graph URLs, `sitemap.xml`, `robots.txt` and JSON-LD.

Try a sub-path build locally:

```bash
VITE_BASE_PATH=/portfolio/ VITE_SITE_URL=https://example.github.io npm run build
npm run preview   # open the printed URL (it includes /portfolio/)
```

If `VITE_SITE_URL` is unset the build still works but emits no canonical URL or sitemap entry (it never invents a domain).

## Visit analytics (optional, Cloudflare Web Analytics)

GitHub Pages has no server logs, so visits are counted by Cloudflare's small beacon script. It is **off by default**: with no token the site makes no third-party requests.

1. Cloudflare dashboard -> Analytics & Logs -> Web Analytics -> Add a site -> hostname `<owner>.github.io` -> manual JS snippet. Copy the `token` value.
2. GitHub repo -> Settings -> Secrets and variables -> Actions -> **Variables** -> New repository variable `CF_BEACON_TOKEN`.
3. Deploy. Results appear in the Cloudflare dashboard after the first visits.

Locally, put `VITE_CF_BEACON_TOKEN=<token>` in `.env.local` only if you want to test the script tag. Ad-blockers block the beacon, so counts are a lower bound.

## Project structure

```
src/
  content/        typed data: profile, experience, skills, projects, knowledge, education
  components/
    layout/       Header (nav + mobile menu), Footer
    sections/     Hero, About, Skills, CareerJourney, Projects, ProjectCard, Engineering, Contact
    diagrams/     HeroTopology (decorative SVG), FlowDiagram (data-driven architecture sketches)
    ui/           Section, Reveal, ButtonLink, Tag, Icons
  hooks/          useActiveSection (scroll-spy), useMediaQuery
  lib/            cn, motion variants, url (base-aware asset paths)
  styles/         index.css - design tokens (@theme), base styles
plugins/seo.ts    build plugin: canonical/OG tags, JSON-LD, static HTML snapshot, robots.txt, sitemap.xml
public/           resume PDF, favicon, og-image
```

## Design and implementation notes

- **Career journey:** one GSAP ScrollTrigger (per breakpoint, via `gsap.matchMedia`) writes a single `--progress` CSS variable; CSS scales the route line horizontally (>= 1280px) or vertically below. The same value decides which stops are "reached". No pinning or scroll-jacking.
- **Reduced motion:** with `prefers-reduced-motion`, the route is fully drawn, all stops are visible, no scroll listeners are created and entrance animations render statically.
- **SEO / crawlability:** the build injects a semantic HTML snapshot (generated from the same content files) and Person JSON-LD into `index.html`. React replaces the snapshot on load, so crawlers and no-JS visitors still get the name, role, experience, skills and projects as plain text. This improves discoverability; it does not guarantee any search ranking.
- **Accessibility:** skip link, landmarks, labelled sections, keyboard-operable tabs (arrow keys / Home / End) and disclosures, visible focus rings, `aria-current` on navigation.
- **Routing:** single page with hash anchors, so no SPA rewrites are needed; the workflow also copies `index.html` to `404.html` as a safety net.
