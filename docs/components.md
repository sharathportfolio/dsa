# Component-based architecture

This refactor separates the original Shell and Reader modules by responsibility while retaining the V3 interface, route structure, CSS, content, tests and deployment settings. No new runtime dependencies were added.

## Layout and navigation

- `components/layout/AppShell.tsx`: global layout composition and animated reading area.
- `components/layout/Header.tsx`: brand, search trigger, theme and reading controls.
- `components/layout/BackToTop.tsx`: scroll-to-top action.
- `components/layout/KeyboardShortcuts.tsx`: keyboard reference dialog.
- `components/navigation/Sidebar.tsx`: content-driven navigation and expandable categories.
- `components/navigation/SidebarResize.tsx`: pointer and keyboard resizing.
- `components/navigation/TableOfContents.tsx`: headings, active section and quick links.
- `components/navigation/ArticlePagination.tsx`: previous/next article links.

## Content UI

- `components/home/`: HomeHero, KnowledgeBase, QuickReference and EssentialNotes render the homepage sections.
- `components/catalog/CategoryList.tsx`: topic, difficulty and category filtering.
- `components/reader/ArticlePage.tsx`: server-side article composition.
- `components/reader/ArticleHeader.tsx`: breadcrumbs, metadata and tags.
- `components/reader/ArticleContent.tsx`: server-side Markdown/MDX/TXT rendering and related links.
- `components/reader/ArticleView.tsx`: client-side reading tabs, filtering, print and download controls.
- `components/code/Code.tsx`: reusable code display, highlighting, line numbers, expansion and fullscreen.
- `components/code/CodeBlock.tsx`: Markdown/MDX fenced code adapter.
- `components/code/Solutions.tsx`: solution approaches, complexity and programming language tabs.
- `components/search/SearchDialog.tsx`: search interface and result keyboard navigation.
- `components/ui/Glyph.tsx`: shared icons.

## Logic and content

- `hooks/useShellController.ts`: coordinates navigation, search, keyboard events and shell state.
- `hooks/useReadingPreferences.ts`: theme, font size, sidebar width, persistence and service worker registration.
- `hooks/useTableOfContents.ts`: observe headings and scroll position.
- `lib/content.ts`: server-only content loader (import its types using `import type` in client components).
- `lib/highlight.ts`, `lib/languages.ts`: shared code rendering configuration.
- `app/`: routes, global stylesheet and metadata; UI is composed from `components/`.
- `content/`: source notes and solution JSON; add new files here instead of creating routes.

The original CSS is intentionally kept together to avoid visual regressions. Full production build, browser tests and visual parity checks require a successful dependency installation. See verification report.
