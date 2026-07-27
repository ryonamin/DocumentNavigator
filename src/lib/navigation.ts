import type { CollectionEntry } from 'astro:content';

export type DocEntry = CollectionEntry<'docs'>;
export type NavAnnotationEntry = CollectionEntry<'navAnnotations'>;

export interface Breadcrumb {
  label: string;
  /** Japanese phrasing of `label`, when one is known; falls back to `label` otherwise. */
  labelJa: string;
  href: string;
  isCurrent?: boolean;
}

/** A label/description pair localized into English and Japanese. */
export interface LocalizedText {
  en: string;
  ja: string;
}

/**
 * A single node in the navigation tree. A node is either a "category"
 * (has children, no articleSlug) or a "leaf" that points at an article
 * (articleSlug is set). Because an article can declare several `paths`
 * in its front matter, the same articleSlug can appear as a leaf in
 * multiple places in the tree.
 */
export interface NavNode {
  /** The last path segment, e.g. "setup" */
  segment: string;
  /** Full path from the root, e.g. "guides/setup" */
  path: string;
  /** Display label for this node */
  label: string;
  /** Japanese phrasing of `label`, when one is known; falls back to `label` otherwise. */
  labelJa: string;
  /** Lead line shown on this node's own page, only set for category nodes */
  intro?: string;
  /** Japanese phrasing of `intro`, when one is known */
  introJa?: string;
  /** Set when this node is the endpoint of one of an article's paths */
  articleSlug?: string;
  /** Sort key: an article's own `order`, or the smallest order among descendants */
  order: number;
  children: Map<string, NavNode>;
}

function toTitleLabel(segment: string): string {
  return segment
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function splitPath(path: string | string[]): string[] {
  if (Array.isArray(path)) return path.filter(Boolean);
  return path.split('/').filter(Boolean);
}

function createNode(segment: string, path: string): NavNode {
  const label = toTitleLabel(segment);
  return {
    segment,
    path,
    label,
    labelJa: label,
    order: Number.POSITIVE_INFINITY,
    children: new Map(),
  };
}

/** An entry from nav-annotations.yaml: category paths carry both fields, article slugs carry only `label`. */
export interface CategoryContentEntry {
  label?: LocalizedText;
  intro?: LocalizedText;
}

/**
 * Builds the categoryContent lookup from the raw `navAnnotations` collection.
 * The root path's entry is keyed "/" in nav-annotations.yaml (Astro's file
 * loader rejects an empty-string id) and is translated back to "" here,
 * the path NavNode uses internally for the root.
 */
export function buildCategoryContentMap(entries: NavAnnotationEntry[]): Map<string, CategoryContentEntry> {
  return new Map(entries.map((entry) => [entry.id === '/' ? '' : entry.id, entry.data]));
}

/**
 * Builds the full navigation tree from every `paths` entry of every
 * article in the collection. This is the single source of truth for
 * navigation — nothing about the site structure is hardcoded.
 *
 * `categoryContent` is the nav-annotations.yaml lookup, keyed either by a pure
 * category node's full path (supplying a situational label + intro; without
 * an entry, the node falls back to a title-cased path segment), by the root
 * path (the empty string, for the top page), or by an article's `slug`
 * (supplying its title as `label` — articles have no `title` front-matter
 * field of their own). Without an entry, an article leaf falls back to a
 * title-cased path segment too; the root falls back to "Home"/"ホーム".
 */
export function buildNavigationTree(
  entries: DocEntry[],
  categoryContent?: Map<string, CategoryContentEntry>
): NavNode {
  const root = createNode('', '');
  root.label = 'Home';
  root.labelJa = 'ホーム';

  for (const entry of entries) {
    const slug = entry.data.slug;
    const label = categoryContent?.get(slug)?.label;
    for (const rawPath of entry.data.paths) {
      const segments = splitPath(rawPath);
      let node = root;

      segments.forEach((segment, index) => {
        const fullPath = segments.slice(0, index + 1).join('/');
        const isLast = index === segments.length - 1;

        let child = node.children.get(segment);
        if (!child) {
          child = createNode(segment, fullPath);
          node.children.set(segment, child);
        }

        if (isLast) {
          child.articleSlug = slug;
          if (label) {
            child.label = label.en;
            child.labelJa = label.ja;
          }
          child.order = entry.data.order;
        }

        node = child;
      });
    }
  }

  if (categoryContent) {
    applyCategoryContent(root, categoryContent);
  }

  computeCategoryOrder(root);
  return root;
}

/** Assigns situational labels/intros to pure category nodes (leaves keep their own). */
function applyCategoryContent(node: NavNode, categoryContent: Map<string, CategoryContentEntry>): void {
  if (node.articleSlug === undefined) {
    const content = categoryContent.get(node.path);
    if (content?.label !== undefined) {
      node.label = content.label.en;
      node.labelJa = content.label.ja;
    }
    if (content?.intro !== undefined) {
      node.intro = content.intro.en;
      node.introJa = content.intro.ja;
    }
  }
  for (const child of node.children.values()) {
    applyCategoryContent(child, categoryContent);
  }
}

/** Propagates the smallest descendant order up to category nodes, for sorting. */
function computeCategoryOrder(node: NavNode): number {
  let min = node.order;
  for (const child of node.children.values()) {
    min = Math.min(min, computeCategoryOrder(child));
  }
  node.order = min;
  return min;
}

function sortNodes(a: NavNode, b: NavNode): number {
  if (a.order !== b.order) return a.order - b.order;
  return a.label.localeCompare(b.label);
}

/** Resolves the node at an arbitrary path, or undefined if it doesn't exist. */
export function getNodeAtPath(root: NavNode, path: string | string[]): NavNode | undefined {
  let node = root;
  for (const segment of splitPath(path)) {
    const child = node.children.get(segment);
    if (!child) return undefined;
    node = child;
  }
  return node;
}

/** Returns the direct children (categories and/or article leaves) of a path, sorted. */
export function getChildren(root: NavNode, path: string | string[]): NavNode[] {
  const node = getNodeAtPath(root, path);
  if (!node) return [];
  return Array.from(node.children.values()).sort(sortNodes);
}

/** Looks up an article entry by its front-matter `slug`. */
export function getEntryBySlug(entries: DocEntry[], slug: string): DocEntry | undefined {
  return entries.find((entry) => entry.data.slug === slug);
}

/**
 * Every category path in the tree (i.e. every path that is a strict
 * prefix of at least one article path), used to statically generate
 * `/browse/[...segments]` routes.
 */
export function getAllCategoryPaths(entries: DocEntry[]): string[][] {
  const seen = new Set<string>();
  const result: string[][] = [];

  for (const entry of entries) {
    for (const rawPath of entry.data.paths) {
      const segments = splitPath(rawPath);
      for (let length = 1; length < segments.length; length++) {
        const prefix = segments.slice(0, length);
        const key = prefix.join('/');
        if (!seen.has(key)) {
          seen.add(key);
          result.push(prefix);
        }
      }
    }
  }

  return result;
}

/**
 * Builds breadcrumbs for a given full path (e.g. "guides/setup/install").
 * Each intermediate segment links to its `/browse/...` page; the final
 * segment is marked as the current page and, if it resolves to an
 * article, links to its `/docs/...` page with the path context preserved.
 */
export function getBreadcrumbs(root: NavNode, path: string): Breadcrumb[] {
  const segments = splitPath(path);
  const crumbs: Breadcrumb[] = [{ label: root.label, labelJa: root.labelJa, href: '/' }];

  let node = root;
  const acc: string[] = [];

  segments.forEach((segment, index) => {
    acc.push(segment);
    const isLast = index === segments.length - 1;
    const child = node.children.get(segment);
    const label = child ? child.label : toTitleLabel(segment);
    const labelJa = child ? child.labelJa : label;
    const fullPath = acc.join('/');

    const href =
      child?.articleSlug !== undefined
        ? `/docs/${child.articleSlug}?path=${encodeURIComponent(fullPath)}`
        : `/browse/${fullPath}`;

    crumbs.push({ label, labelJa, href, isCurrent: isLast });
    if (child) node = child;
  });

  return crumbs;
}
