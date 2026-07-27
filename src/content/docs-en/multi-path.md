---
slug: multi-path
---

# Adding a second path

Just add another route to an existing article's `paths`.

```yaml
paths:
  - guides/setup/install
  - operations/node-prep/install
  - quickstart/install # <- the third route we just added
```

Once saved, `npm run dev` automatically reflects the new route in the
navigation tree (the same article now becomes reachable both from the
`guides` → `setup` → `install` card and from a `quickstart` → `install`
card). There's no need to duplicate the Markdown file.

## Worked example

The [front matter reference](/docs/front-matter?path=authoring%2Ffront-matter)
you're reading elsewhere on this site uses exactly this mechanism: it has two
routes, `authoring/front-matter` and `internals/schema`. Looking at the front
matter in `src/content/docs/front-matter.md`, you'll see `paths` simply has
two lines — no special code involved.

## Things to note

- `order` is a single field, so it applies to the whole article regardless of
  route — you can't give different routes different sort positions.
- The article's title (`label` in `nav-annotations.yaml`) is likewise a single
  value shared across all routes. If you want a different heading per route,
  it's better to split the route into a separate article instead.
- Breadcrumbs change per route, but the article body (Markdown) itself does
  not change based on route. If you want route-specific guidance text, the
  best you can do in the body itself is point readers toward the relevant
  destination.
