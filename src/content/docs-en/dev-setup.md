---
slug: dev-setup
---

# Development setup

Steps to run this project locally.

## Setup

```bash
npm install
npm run dev
```

Running `npm run dev` serves the top page at `http://localhost:4321`. Editing
Markdown files or `nav-annotations.yaml` is picked up automatically.

## Other commands

| Command            | What it does                                |
| ------------------- | -------------------------------------------- |
| `npm run build`   | Builds the static site into `dist/`          |
| `npm run preview` | Previews the build output locally            |
| `npm run check`   | Runs type checking via `astro check`         |

## Directory map

- `src/content/docs/*.md` — article bodies (one article per file). See the
  [front matter reference](/docs/front-matter?path=authoring%2Ffront-matter).
- `src/content/docs-en/*.md` — English translations of article bodies,
  matched by `slug`. Optional per article.
- `src/content/nav-annotations.yaml` — bilingual labels/descriptions for
  categories and articles. See
  [nav-annotations.yaml and site.yaml](/docs/content-model?path=internals%2Fcontent-model).
- `src/content/site.yaml` — site-wide title and similar chrome.
- `src/lib/navigation.ts` — the logic that builds the navigation tree.
- `src/pages/` — the three route types: top page, category pages, and
  article pages.

Where files physically live and where they sit in the site's navigation
hierarchy are deliberately unrelated. Navigation is built purely from front
matter `paths`.
