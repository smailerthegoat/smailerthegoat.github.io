# Portfolio

My personal website: projects filterable by domain, language, type and status, plus education, learnings and contact.
Built with [Astro](https://astro.build) as a fully static site. There is no backend and no tracking.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

Requires Node 22.12+.

## Where things live

| What | File |
|---|---|
| Name, email, GitHub, LinkedIn, photo | `src/data/site.ts` |
| Domains used as filters | `src/data/domains.ts` |
| Bio, education, coursework, experience, learnings, skills | `src/data/profile.ts` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Colours, fonts, spacing | `src/styles/global.css` (tokens at the top) |

## Adding a project

Create `src/content/projects/<slug>.md`. The frontmatter is validated at build time (see `src/content.config.ts`), so a typo in a domain or a missing field fails the build instead of shipping.

```yaml
---
title: My project
tagline: One line under the title.
summary: Two or three sentences for the card.
year: 2026
period: "Sep 2026"          # quote it if it's only a number
status: completed           # or ongoing
order: 20                   # lower comes first
domains: [ai-security, cybersecurity]
languages: [Python]
tools: [PyTorch]
type: personal              # personal | academic | research | freelance | bootcamp
visibility: public          # private hides the code link and offers a walkthrough instead
repo: https://github.com/...
live: https://...
cover: projects/my-project.jpg   # optional screenshot in public/; otherwise a cover is generated
video:                      # optional, shown as a player with a button
  src: projects/my-project.mp4
  poster: projects/my-project-poster.jpg
  length: 54 s
  caption: What the video shows.
motif: input → model → output    # line printed on the generated cover
highlights:
  - value: "0.98"
    label: "what the number means"
---

Markdown body: overview, what I built, results, limitations.
```

To control the order inside one domain, list project file names in `pinnedByDomain` in `src/data/domains.ts`. When that domain is the only one selected (filter chip or home tab), those projects come first, in that order. A misspelt name fails the build.

`draft: true` keeps a file out of the site. `javions.md` and `scala-webapp.md` are placeholders waiting to be filled in.

## CV

The CV is deliberately not published on the site. Recruiters ask for it through the contact form:
`/contact?reason=cv` opens the form with "CV request" already selected.

## Filter links

Every filter is in the URL, so a CV or an application email can link straight to the relevant view:

- `/projects?domain=ai-security`
- `/projects?domain=cybersecurity&lang=c`
- `/projects?type=academic&status=completed`
- `/projects?q=fuzzing`

## To do before publishing

- [ ] LinkedIn URL in `src/data/site.ts` (hidden while empty)
- [ ] Optional photo: set `photo` in `src/data/site.ts` (e.g. `/images/profile.jpg` in `public/images/`)
- [ ] Javions and the Scala web app write-ups

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. In the repo settings, set **Pages → Source → GitHub Actions**.
A repository named `smailerthegoat.github.io` is served at the root. Any other name, e.g. `portfolio`, is served at `/portfolio/`, and the workflow sets the base path automatically.
