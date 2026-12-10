---
slug: shared/help-system-overview
title: Help System Overview
summary: How the in-app help articles are written, validated and searched.
roles: [shared]
kind: reference
order: 0
keywords: [help, docs, articles]
routes: ["/help"]
anchors:
  searching:
    title: Searching help
    tip: Type a few words; titles and headings rank highest.
---

## What this is

Help articles are Markdown files with validated frontmatter.

> [!TIP]
> Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search from anywhere.

## Searching

| Field    | Weight |
| -------- | ------ |
| Title    | High   |
| Headings | Medium |

> [!WARNING]
> Invalid frontmatter fails the build on purpose.

See [the overview](/help/shared/help-system-overview#searching) or the
[Markdown guide](https://commonmark.org/).
