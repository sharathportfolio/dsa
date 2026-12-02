# V3 requirements and scope

All 41 selected requirements have a corresponding source implementation, content example, or production verification/configuration path. Runtime-dependent functionality is not certified until the dependency install, build and browser tests pass.

| # | Requirement | Implementation / scope |
|---:|---|---|
| 1 | Collapsible and resizable sidebar | Shell: category toggles, panel collapse, pointer and keyboard resize |
| 2 | Sticky TOC with active section | Shell: independent scroll columns, heading scan and scroll tracking |
| 3 | Reading font size | A−/A+, including mobile menu; preference storage |
| 4 | Code line numbers | Reader code component |
| 5 | Expandable content/code | Native details sections; expand/collapse code |
| 6 | Fullscreen code view | Large modal code view with Escape |
| 7 | Back to top | Floating button on long articles |
| 8 | Keyboard navigation | Search, arrow selection, Enter, Escape, focus shortcut and keyboard resize |
| 9 | Comprehensive starter library | 85 articles across seven collections; 24 with code files |
| 10 | Comparison pages | Comparisons article with five comparisons and selector |
| 11 | When to Use What | Quick-reference article |
| 12 | Language cheat sheets | Three-language syntax table with language filter |
| 13 | Pattern recognition | Quick-reference article |
| 14 | Common mistakes | Reference article and topic pitfalls |
| 15 | DSA glossary | Definitions with filter |
<!-- | 16 | Mathematical formulas | KaTeX-rendered formula article | -->
| 17 | Real-world use cases | Concept article sections |
| 18 | Brute/optimized tabs | Problem variants in JSON |
| 19 | Custom and LeetCode implementations | Merge Two Sorted Lists; custom LinkedList class note |
| 20 | Alternative approaches | Two Sum sort + pointers; recursive merge |
| 21 | Code explanation | Per-variant explanation and article prose |
| 22 | Test and edge cases | Six problem pages and automated tests |
| 23 | Original LeetCode links | Frontmatter sourceUrl |
| 24 | Related problems | Metadata links |
| 25 | Automatic pages | Static catch-all route and generateStaticParams |
| 26 | Automatic sidebar | Metadata-based catalog |
| 27 | MD, TXT, MDX | File loader and MDX/Markdown renderer; TXT plain rendering |
| 28 | KaTeX | remark-math, rehype-katex and stylesheet |
| 29 | Frontmatter and metadata | gray-matter and route metadata |
| 30 | Internal links | Markdown links and related routes |
| 31 | Last updated | Frontmatter updated field; omit when unknown |
| 32 | Original/enhanced | Sibling original files, source tab and export |
| 33 | Advanced search | Local title-weighted multi-term search across notes/code |
| 34 | Content validation | Slugs, metadata, routes, link paths and variant language validation |
| 35 | Performance | Static export, compact search, modular highlight grammars, responsive CSS; benchmark not performed |
| 36 | Accessibility | Semantic navigation, labelled controls, visible focus, skip link, reduced motion and keyboard interactions; audit not performed |
| 37 | Offline PWA | Manifest, icons, generated versioned precache service worker; runtime test pending |
| 38 | SEO/sitemap | Metadata, canonicals, robots and sitemap using configured origin |
| 39 | Print-friendly | Print CSS, expand sections and browser print/PDF |
| 40 | Unit/browser tests | Node tests and Playwright specs; browser execution blocked |
| 41 | AWS Amplify | Static build specification and deployment instructions |

Explicitly excluded: bookmarks, solved/review status, learning progress, spaced repetition, flashcards, personal notes, notebook/editor/import UI, personal remarks, interactive visualizations and step-by-step dry runs. No database, login, dashboard or paid APIs.

Implementation decisions: static export and LocalStorage preferences; local content authoring through repository files; no IndexedDB; no runtime code execution; no original personal notes supplied. The starter library is not an exhaustive collection of all LeetCode problems or implementations of every operation in every data structure.
