---
slug: content-model
---

# nav-annotations.yaml and site.yaml

`src/content.config.ts` defines four Content Collections.

## The `docs` collection

Article bodies, loaded from `src/content/docs/*.md`. Its schema is `slug` /
`order` / `paths`. See the
[front matter reference](/docs/front-matter?path=internals%2Fschema) for
details.

## The `docsEn` collection

Optional English article bodies, loaded from `src/content/docs-en/*.md` and
matched against a `docs` entry by `slug`. Its schema is just `slug` — sort
order and routes stay solely owned by the `docs` entry, since those are
navigation concerns, not translation concerns. An article with no matching
entry here has no English translation yet, and its body is shown in Japanese
regardless of the selected UI language.

## The `navAnnotations` collection

Loads `src/content/nav-annotations.yaml` as a single file. Its keys are one of:

- A category's full path (e.g. `operations/node-prep`) — can have a `label`
  (bilingual heading) and an `intro` (the lead text shown on that category's
  own page).
- The root path — written in YAML as the key `"/"` (because Astro's file
  loader rejects an empty-string id). `buildCategoryContentMap()` converts
  this internally to the empty string `""`.
- An article's `slug` — `label` only. This becomes the article's title.
  Since there's no `title` field in front matter, all bilingual titles are
  kept in this one file.

```yaml
guides/setup:
  label:
    en: I need to install and configure it
    ja: インストールと初期設定を行いたい
  intro:
    en: Choose the option that matches your situation.
    ja: 状況に近いものを選んでください。

install:
  label:
    en: How to install the toolchain on a fresh machine.
    ja: まっさらな環境にツールチェーンをインストールする。
```

Category labels are written as situational descriptions rather than plain
nouns (e.g. "I need to install and configure it"). This makes browsing the
site read like a decision tree — "which of these describes you?" — rather
than a table of contents. If an entry is omitted, the last path segment is
title-cased as a fallback.

## The `site` collection

`src/content/site.yaml` is a single singleton entry keyed `"main"`, holding
the site-wide header title (`siteTitle`) and browser-tab title suffix
(`titleSuffix`). Loaded via `getSiteConfig()` in `src/lib/site.ts`.

## Files that render these onto the page

- `src/layouts/DocLayout.astro` — shows the header title from `site.yaml`
  and holds the shared language-switch button.
- `src/components/NavCard.astro` / `NavGrid.astro` — take an array of
  `NavNode`, determine whether each is a category or an article leaf, and
  render the card listing.
- `src/pages/index.astro` / `browse/[...segments].astro` /
  `docs/[...slug].astro` — the three route types: top page, category page,
  and article page, respectively.
