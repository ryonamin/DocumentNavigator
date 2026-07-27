---
slug: what-is-breadcrumb
---

# What is a breadcrumb?

A "breadcrumb" (breadcrumb trail, or breadcrumb navigation) is a navigation
element that shows, as a row of links, where the page you're looking at sits
within the overall structure of the site. It's usually shown near the top of
the page, like:

```
Home > Category > Subcategory > Current page
```

This site shows the same thing right above each article's heading.

## Where the name comes from

It comes from the fairy tale "Hansel and Gretel," in which the siblings drop
breadcrumbs behind them in the forest so they won't get lost. Websites borrow
the same name for the same idea: a trail that helps you keep track of where
you are and how you got there.

## What it's for

- **Shows where you are** — you can tell at a glance where you sit in the
  site's hierarchy.
- **Lets you jump back up a level** — each breadcrumb item is a link, so you
  can return to an intermediate category page in one click.
- **Makes the site's structure easier to follow** — especially on sites with
  deep category trees, where it's easy to lose track of your location.

## How it works on this site

The breadcrumbs on this site are a little unusual: **the same page can show a
different breadcrumb trail depending on which route you clicked through to
get there.** That's because a single article can be reachable from more than
one category. To learn how this mechanism itself works, see
[How breadcrumbs work](/docs/breadcrumbs?path=internals%2Fbreadcrumbs).

The component that renders it is `src/components/Breadcrumbs.astro`.
