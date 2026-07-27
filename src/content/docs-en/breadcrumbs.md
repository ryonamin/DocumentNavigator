---
slug: breadcrumbs
---

# How breadcrumbs work

> If you want to know what a "breadcrumb" even is first, see
> [What is a breadcrumb?](/docs/what-is-breadcrumb?path=getting-started%2Fwhat-is-breadcrumb).
> This page covers the mechanism (implementation) behind it.

The breadcrumb trail changes depending on "which route (path context) was
used to reach this article." This is implemented inside
`src/pages/docs/[...slug].astro`, by combining a server-side default with a
client-side override.

## 1. Server-side default (at build time)

An article page uses the **first element** of the front matter `paths` array
as its default path context, generates the breadcrumb trail with
`getBreadcrumbs()` (`src/lib/navigation.ts`), and embeds it directly in the
HTML. This means **the correct breadcrumb trail is always shown even with
JavaScript disabled**.

## 2. Client-side override (progressive enhancement)

Category pages and card grids (`NavGrid` / `NavCard`) always attach
`?path=<route>` to links pointing at an article (for example,
`/docs/front-matter?path=internals%2Fschema`).

Each article page embeds a small inline `<script>`. Only when the `?path=`
value is one of that article's declared `paths` does the script rebuild the
breadcrumb list (`id="breadcrumbs-list"`) in the DOM based on that route. If
it isn't included, or `?path=` is absent, the script does nothing, and the
server-rendered default breadcrumb trail is left as-is.

→ Even for the same `/docs/front-matter` URL, the breadcrumb trail shown
differs depending on whether you arrived via `authoring/front-matter` or via
`internals/schema`. You can verify this yourself by opening the
[front matter reference](/docs/front-matter?path=authoring%2Ffront-matter)
from each of those two routes separately.

## 3. Breadcrumbs on category pages

Category pages (`/browse/...`) are each unique to their own segment list, so
these can be determined statically at build time — no client-side JS needed.

## Related components

- `src/components/Breadcrumbs.astro` — renders `items: Breadcrumb[]` as an
  `<ol id="breadcrumbs-list">`. That `id` is the hook the client script uses
  to swap out the DOM.
- `src/layouts/DocLayout.astro` — the shared layout that holds the header,
  breadcrumbs, and body container.
