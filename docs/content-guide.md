# Content authoring and migration

## Create a new article

1. Choose a category directory in `content/`.
2. Use a lowercase hyphenated filename such as `circular-buffer.md`.
3. Supply metadata, then headings and content. Do not add a second H1 unless you want an extra heading: the page title is generated from frontmatter.
4. Add related paths with a trailing slash. Run `npm run validate` and restart the dev server if needed, or rebuild for production.

```markdown
---
title: Circular Buffer
description: Fixed-capacity queue backed by an array.
summary: Reuse array positions using modular indexing.
tags: [queue, array]
updated: '2026-11-24'
related: [/data-structures/queue/]
---

## What is it?

A fixed-capacity buffer whose indices wrap around.

## Why use it?

Avoid shifting elements during queue operations.

## Complexity

| Operation | Time |
| --- | --- |
| Enqueue | O(1) |
| Dequeue | O(1) |

## Key points

Distinguish full and empty states.
```

Markdown supports headings, lists, fenced code, tables, links, and KaTeX (`$...$` for inline formulas, `$$...$$` for display formulas). TXT supports optional frontmatter followed by plain text; the validator requires metadata for routable production notes. Trusted MDX supports the same Markdown syntax plus the registered `<Solutions />` component. Do not include unreviewed JSX, imports or expressions in MDX. Avoid raw HTML in regular Markdown; use fenced examples or plain Markdown instead.

## Solution files

For `topic.md` or `topic.mdx`, add `topic.solutions.json` in the same directory. A solution file is an array of variants:

```json
[
  {
    "label": "Optimized",
    "time": "O(n)",
    "space": "O(1)",
    "explanation": "Scan once while maintaining a running sum.",
    "code": {
      "JavaScript": "function sum(a) { return a.reduce((s,x)=>s+x,0); }",
      "TypeScript": "function sum(a: number[]): number { return a.reduce((s,x)=>s+x,0); }",
      "Python": "def total(a):\n    return sum(a)"
    }
  }
]
```

For Markdown, the implementation is appended automatically. For trusted MDX, put `<Solutions />` under the desired heading, as in `content/problems/two-sum.mdx`. Add additional variants for brute force, optimized, alternative or custom implementation, as applicable. Problem frontmatter also needs `number`, `difficulty` (Easy / Medium / Hard), and `sourceUrl` (LeetCode link).

## Migrate existing notes safely

1. Keep a backup of your MD/TXT files before editing.
2. Put the original beside the enhanced article as `slug.original.md` or `slug.original.txt`. It is preserved verbatim and excluded from generated navigation.
3. Create `slug.md` (or `.txt` / `.mdx`) with metadata and your revised explanation. The Original notes tab displays the preserved original. If none exists, the Source Markdown tab displays the actual source file instead.
4. Add stable related links and solution JSON where appropriate.
5. Validate, build and deploy. There is no in-browser note editing or file uploading in V3, by design.

## Recommended note format

Definition; why; when to use; internal working; types/operations; time and auxiliary space; implementation where useful; trade-offs; real-world applications; common mistakes; key points; related topics. For problems: statement, input/output, constraints, data structure, approaches, code explanation, comparison, test cases, takeaway and related problems. Do not add progress, remarks, solved status, bookmarks, flashcards or interactive dry runs.
