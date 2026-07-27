import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const localizedText = z.object({
  en: z.string(),
  ja: z.string(),
});

/**
 * `paths` holds every logical route that leads to this article.
 * A single article file can therefore be reachable from multiple places
 * in the navigation tree without duplicating the Markdown file.
 *
 * There is no `title` field here — an article's bilingual title lives in
 * nav-annotations.yaml as `label`, keyed by `slug`, so all bilingual copy is
 * maintained in one place.
 */
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    slug: z.string(),
    order: z.number().default(0),
    paths: z.array(z.string()).min(1, 'At least one path is required'),
  }),
});

/**
 * English body text for an article in `docs`, matched by `slug` (not by
 * filename — the file can be named anything). This is a separate
 * collection rather than a field on `docs` so that each language's prose
 * lives in its own file. `order` / `paths` are not repeated here: they are
 * navigation concerns and stay singly-owned by the `docs` entry. An
 * article with no matching entry here simply has no English translation
 * yet, and the page falls back to showing the Japanese body in both
 * languages.
 */
const docsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs-en' }),
  schema: z.object({
    slug: z.string(),
  }),
});

/**
 * A shared lookup keyed either by category path (e.g. "operations/node-prep"),
 * the root path (the empty string, for the top page), or by an article's
 * `slug` (e.g. "install"). For category paths (including the root), `label`
 * overrides the auto-generated title-case name with a phrase describing the
 * user's situation, so browsing reads as a decision tree ("which of these
 * describes you?") rather than a table of contents, and `intro` is the lead
 * line shown on that node's own page when you navigate into it; pure category
 * nodes have no Markdown file of their own, so this is their only source of
 * content. For article slugs, `label` is the article's title — `intro` is
 * only meaningful for category paths.
 */
const navAnnotations = defineCollection({
  loader: file('./src/content/nav-annotations.yaml'),
  schema: z.object({
    label: localizedText.optional(),
    intro: localizedText.optional(),
  }),
});

/**
 * Site-wide chrome that isn't tied to any single navigation node: the
 * header title and the browser-tab title suffix. A singleton entry, keyed
 * "main", in the same shape as `navAnnotations`.
 */
const site = defineCollection({
  loader: file('./src/content/site.yaml'),
  schema: z.object({
    siteTitle: localizedText,
    titleSuffix: z.string(),
  }),
});

export const collections = { docs, docsEn, navAnnotations, site };
