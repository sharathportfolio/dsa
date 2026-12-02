# Architecture

## Goals

- Clear long-term DSA reference, not a learning-tracking app.
- Low-cost static hosting; no account, backend, payment or database.
- Content files are the source of truth. Adding content does not require writing a new React route.
- Keep authoring, presentation and solution code separate.

## Build flow

```mermaid
flowchart LR
  A[MD / TXT / trusted MDX files] --> B[Validate frontmatter, slugs and links]
  B --> C[Next.js static generation]
  D[Solution JSON and preserved originals] --> C
  C --> E[HTML, JS, CSS, fonts and search data]
  E --> F[Versioned service worker and precache list]
  F --> G[AWS Amplify static hosting]
  G --> H[Desktop and mobile browser]
  H --> I[LocalStorage theme, language and reading preferences]
```

The Mermaid diagram is documentation only, not an algorithm visualizer in the website.

## Reading flow

The root layout loads the article index. The Shell uses metadata to build categories and navigation, ranks search results using title matches and full-text terms, and displays the responsive sidebar and scroll-aware table of contents. The catch-all route resolves category and article paths. Server-side MDX compilation processes Markdown, GFM tables and mathematics; heading IDs and collapsible sections are generated from the resulting document tree. TXT bodies are rendered as plain text. Solutions are structured JSON, presented with approach and language tabs and syntax-highlighted code.

## Directory layout

```text
recall-v3/
├── app/
│   ├── [...parts]/page.tsx    # Static category and article routes
│   ├── layout.tsx            # Global shell and metadata
│   ├── page.tsx              # Home
│   ├── globals.css           # Responsive design and print CSS
│   ├── sitemap.ts            # Sitemap when site URL is configured
│   └── robots.ts
├── components/
│   ├── layout/               # AppShell, Header, BackToTop, KeyboardShortcuts
│   ├── navigation/           # Sidebar, resize handle, table of contents, pagination
│   ├── home/                 # Homepage hero, knowledge base and references
│   ├── reader/               # Article page, header, content, reading modes
│   ├── code/                 # Code, MDX code adapter, solution tabs
│   ├── catalog/              # Category and problem filters
│   ├── search/               # Search dialog
│   └── ui/                   # Shared icon component
├── hooks/                    # Shell state, reading preferences, heading observer
├── content/
│   ├── fundamentals/
│   ├── data-structures/
│   ├── algorithms/
│   ├── patterns/
│   ├── problems/
│   ├── interviews/
│   └── reference/
├── lib/
│   ├── content.ts            # File loader and search index
│   ├── shared.mjs            # Search ranking, slug and category utilities
│   ├── rehype-sections.ts     # Expandable headings
│   ├── highlight.ts           # Syntax highlighting registration
│   └── languages.ts           # Shared language names
├── public/                   # Icons and PWA manifest
├── scripts/                  # Validator, offline generation, local static server
├── tests/                    # Node, Python and Playwright tests
├── docs/
├── amplify.yml
└── package.json
```

## Persistence and security

Only theme, reading size, sidebar width and language preference are persisted using LocalStorage. No personal content is stored there. Service Worker caches static assets in Cache Storage; no IndexedDB is required. MDX must be trusted repository code. Plain TXT is escaped through React. JavaScript code snippets are displayed, not executed by the website. The unit-test runner executes only the checked-in examples in Node VM contexts; never treat VM execution as an untrusted code sandbox.

## Scaling notes

The initial index is small and intentionally client-side. For thousands of large articles, split search into a separately fetched static index or use a build-time search engine such as Pagefind. Revisit total precache size for very large libraries; the starter worker precaches the exported pages, JS, CSS, and fonts. Offline use requires a successful online visit and completed service-worker installation; browser storage limits and eviction apply. There is no cross-device preference synchronization.
