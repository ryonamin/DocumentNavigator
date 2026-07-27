---
slug: add-page
---

# How to add a new page

## Steps

1. Create a new `.md` file under `src/content/docs/` (the filename doesn't
   matter — it has no bearing on where the page sits in navigation).
2. In the front matter, write `slug` and `paths` (at least one). `order` is
   optional (defaults to `0`). See the
   [front matter reference](/docs/front-matter?path=authoring%2Ffront-matter)
   for details on each field.
3. Add a bilingual `label` (used as the article's title) to
   `src/content/nav-annotations.yaml`, keyed by the article's `slug`. If you skip
   this, the last segment of `paths` is title-cased and shown as-is.
4. Write the body in Markdown.

That's it — the following happen automatically:

- The article is picked up automatically by the card listings on the top page
  and category pages. Articles are scanned fresh via `getCollection('docs')`
  every time, so there's no list to hardcode anywhere.
- Any category that doesn't yet exist along the route(s) in `paths` is
  automatically generated as an intermediate category node in the navigation
  tree. Categories can also get a label via `nav-annotations.yaml` (falling back
  to a title-cased version of the path segment if not given).

### Adding an English body (optional)

If you also want an English version of the body, add a file with the same
`slug` under `src/content/docs-en/` (again, the filename doesn't matter):

```md
---
slug: example
---

# Example

Write the English body here.
```

An article with no matching file in `src/content/docs-en/` simply has no
English translation yet, and its body is shown in Japanese regardless of the
selected language.

## Minimal example

```md
---
slug: example
paths:
  - internals/example
---

# Example

Write the body here in Markdown.
```

Since `order` is omitted, it's treated as `0`, which generally sorts near the
front within the same category (ties are broken alphabetically by label).
