---
slug: front-matter
---

# Front matter reference

> This page is set up to be reachable from two different routes: "I want to
> add or edit documentation → front matter" and "I want to understand how it
> works internally → schema." Its front matter `paths` lists both values.
> The breadcrumbs above change depending on which card you clicked to get
> here — this is a live example of Document Navigator's central feature,
> multi-path navigation.

Each field's meaning is validated by the Zod schema in
`src/content.config.ts`.

| Field    | Type       | Required | Description                                                              |
| -------- | ---------- | -------- | -------------------------------------------------------------------------- |
| `slug`   | `string`   | ✅       | The identifier used in the `/docs/<slug>` URL. Independent of the filename. |
| `order`  | `number`   |          | Sort order within the same tier (lower sorts first). Defaults to `0`.      |
| `paths`  | `string[]` | ✅       | The logical route(s) this article can be reached from. **At least one.**   |

There is no `title` front-matter field. An article's bilingual title is
written in `src/content/nav-annotations.yaml`, keyed by `slug`, rather than in
front matter (see
[nav-annotations.yaml and site.yaml](/docs/content-model?path=internals%2Fcontent-model)
for details). This design keeps all bilingual copy in one place.

## Example

```md
---
slug: install
order: 1
paths:
  - guides/setup/install
  - operations/node-prep/install
---

# Install

Write the body here in Markdown.
```

The concrete steps for adding another entry to `paths` are covered in
[Adding a second path](/docs/multi-path?path=authoring%2Fmulti-path).
