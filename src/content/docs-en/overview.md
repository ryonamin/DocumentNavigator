---
slug: overview
---

# What Document Navigator is

This site is a documentation site template implemented using only Astro's
[Content Collections](https://docs.astro.build/). Its defining feature is that
**a single article can have multiple logical routes (paths)**. The same
article can be reached from several different entry points — for example, a
route for first-time setup and a route for people who already run it in
production.

The manual you are reading right now is itself written using nothing but this
site's own mechanisms. In other words, this manual doubles as a live sample of
Document Navigator's content.

## Main features

- **Multi-path navigation** — Just list several entries in an article's front
  matter `paths`, and the same article becomes reachable from multiple places
  in the navigation tree. See
  [Adding a second path](/docs/multi-path?path=authoring%2Fmulti-path) for details.
- **Breadcrumbs that adapt to the route you took** — Even for the same URL, the
  breadcrumb trail shown differs depending on which card you clicked to get
  there. If the word "breadcrumb" itself is unfamiliar, see
  [What is a breadcrumb?](/docs/what-is-breadcrumb?path=getting-started%2Fwhat-is-breadcrumb);
  for how it's implemented, see
  [How breadcrumbs work](/docs/breadcrumbs?path=internals%2Fbreadcrumbs).
- **Bilingual (Japanese/English) UI** — The language switch in the top-right
  corner toggles the display language of headings, cards, breadcrumbs, and
  article body text (before you choose, the initial language is guessed from
  your browser's language setting; after you choose, that choice is saved in
  the browser). Article bodies are not auto-translated: each article's
  English text lives in its own file under `src/content/docs-en/`, matched by
  `slug` (an article with no English file yet is shown in Japanese instead).
- **No hardcoded navigation** — The card listings on the top page and category
  pages are built dynamically by scanning articles on every request. Adding a
  new article is enough for it to show up in navigation.

## Where to start

- To run this project yourself, see
  [Development setup](/docs/dev-setup?path=getting-started%2Fdev).
- To add a new page, see
  [How to add a new page](/docs/add-page?path=authoring%2Fadd-page).
- If you're curious how it works internally, see
  [How the navigation tree is built](/docs/navigation-model?path=internals%2Fnavigation).
