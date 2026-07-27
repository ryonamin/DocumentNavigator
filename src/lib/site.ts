import { getEntry } from 'astro:content';

/** Loads the singleton `site.yaml` entry (site chrome + top-page copy). */
export async function getSiteConfig() {
  const entry = await getEntry('site', 'main');
  if (!entry) {
    throw new Error('src/content/site.yaml is missing its "main" entry');
  }
  return entry.data;
}
