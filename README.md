# Recall V3

A personal DSA reference handbook: emerald green, three-column documentation layout, structured notes, multiple solution approaches, and JavaScript / TypeScript / Python implementations. This is the source project corresponding to the approved V3 preview, with a starter library of 85 substantive articles and 99 code snippets across 33 variants. It does not include a database, authentication, paid APIs, tracking, personal notebook, flashcards or algorithm visualizers.

## Component-based organization

The UI is split into 21 components across layout, navigation, home, reader, code, catalog, search and ui folders. Shared state is managed by three hooks under `hooks/`. The original routes, content and global stylesheet are retained. See [component guide](docs/components.md) for the complete map.

## Quick start

Requirements: Node.js 22 LTS or newer (22 recommended), npm, and internet access to install packages. Python 3 is optional for checking the Python snippets.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the actual static deployment:

```bash
npm run validate
npm test
npm run typecheck
npm run build
npm run preview
```

Open http://127.0.0.1:4173. `npm run build` creates `out/` and generates the offline cache manifest. `npm start` also serves that static output locally. To run the browser suite:

```bash
npx playwright install chromium
npm run test:e2e
```

Optional Python verification: `python3 tests/python_examples.py`.

**Verification status:** dependency installation was blocked by DNS/network access in the generation environment. The complete Next.js build, full application typecheck and browser tests are not yet verified. The dependency-free JavaScript tests, source syntax checks, starter content validation, and strict TypeScript snippet compilation passed. See [verification report](docs/verification.md). The archive intentionally excludes `node_modules`, `out`, `.next`, and a lockfile because npm installation was not possible. After the first successful install, commit the generated `package-lock.json` and use `npm ci` in CI/Amplify for reproducibility.

## Content

| Collection | Articles |
|---|---:|
| DSA Fundamentals | 8 |
| Data Structures | 18 |
| Algorithms | 23 |
| Problem-Solving Patterns | 17 |
| Coding Problems | 6 |
| Interview Preparation | 5 |
| Quick Reference | 8 |
| Total | 85 |

The catalog covers the agreed broad DSA topics; 24 articles have dedicated three-language implementation files (33 variants, 99 snippets). The six complete starter problem pages include Two Sum, Merge Two Sorted Lists, Reverse Linked List, Valid Parentheses, Longest Substring Without Repeating Characters and Binary Search. Not every concept has full code for every operation; expand as you learn. The custom linked-list examples use `value`, while LeetCode examples use the platform-supplied `ListNode.val`. The site is a reference, not a live code judge.

Your own Markdown and TXT files were not supplied with the approved request, so this archive contains original starter material rather than a migration of private notes. A labelled illustrative original-source file is supplied to demonstrate preservation.

## How to add notes

Put a `.md`, `.txt`, or trusted `.mdx` file into a category directory under `content/`. Add frontmatter with `title`, `description`, `summary`, `tags`, `related`, and optionally `updated`. The filename becomes the slug. Add optional `<slug>.solutions.json` for approach/language tabs and `<slug>.original.md` or `<slug>.original.txt` for preserved source material. Rebuild to generate the pages, navigation, search index, sitemap and service worker automatically. See [content guide](docs/content-guide.md).

## Technology

Next.js App Router (static export), TypeScript, Tailwind CSS, custom CSS/components, Framer Motion, gray-matter, MDX Remote, GitHub Flavored Markdown, KaTeX, highlight.js, Lucide icons, local full-text search, LocalStorage preferences, and a versioned service worker. No backend or cloud database. MDX is executable at build time: only use reviewed, trusted repository files. Do not expose untrusted MDX uploads.

## Documentation

- [Architecture and folder structure](docs/architecture.md)
- [Content authoring and migration](docs/content-guide.md)
- [AWS Amplify deployment](docs/deployment.md)
- [Requirements and implementation status](docs/requirements.md)
- [Verification report](docs/verification.md)

    "build": "next build && node scripts/offline.mjs",
