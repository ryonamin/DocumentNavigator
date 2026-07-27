---
slug: navigation-model
---

# How the navigation tree is built

All navigation-related logic lives in `src/lib/navigation.ts`. Rather than
hardcoding the site structure anywhere, the tree is rebuilt from scratch
every time, purely from every article's front matter.

## `NavNode`

The type representing one node in the tree. A node is either a "category"
(has children, but no `articleSlug`) or an "article leaf" (has
`articleSlug`). When an article has multiple `paths`, several leaf nodes
sharing the same `articleSlug` are generated at different places in the
tree.

```ts
interface NavNode {
  segment: string;       // the last path segment, e.g. "setup"
  path: string;           // the full path from the root, e.g. "guides/setup"
  label: string;          // display label (English)
  labelJa: string;        // display label (Japanese)
  intro?: string;         // lead text shown on the category's own page
  articleSlug?: string;   // set only for article leaves
  order: number;          // sort key
  children: Map<string, NavNode>;
}
```

## Main functions

- `buildNavigationTree(entries, categoryContent)` — walks every `paths`
  entry of every article to build the tree. Given `categoryContent` (a `Map`
  built from `nav-annotations.yaml`), it applies a bilingual label/intro to each
  node.
- `getChildren(root, path)` — returns the list of child nodes directly under
  a given path, sorted by `order` then label. The card listings on the top
  page and category pages pass this return value straight into `NavGrid`.
- `getNodeAtPath(root, path)` — retrieves the node corresponding to a given
  path.
- `getEntryBySlug(entries, slug)` — looks up an article entry by its front
  matter `slug`.
- `getAllCategoryPaths(entries)` — enumerates, without duplicates, every
  intermediate category route across all `paths` that isn't an article
  itself. Used by `getStaticPaths()` in
  `src/pages/browse/[...segments].astro` to generate static pages.
- `getBreadcrumbs(root, path)` — returns the breadcrumb array for a given
  path. See
  [How breadcrumbs work](/docs/breadcrumbs?path=internals%2Fbreadcrumbs)
  for how this works in detail.

## How sort order is decided

A category node's `order` propagates up from the smallest `order` among its
descendants (`computeCategoryOrder`). So if a category contains an article
with `order: 1`, that category itself sorts ahead of its sibling categories.
