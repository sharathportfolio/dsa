export const groups = [
  [
    'fundamentals',
    'DSA Fundamentals',
    'Build strong foundations in complexity and problem solving.',
    'graduation',
  ],
  [
    'data-structures',
    'Data Structures',
    'Understand how data is stored, organized and accessed.',
    'layers',
  ],
  [
    'algorithms',
    'Algorithms',
    'Searching, sorting, traversal and optimization.',
    'bolt',
  ],
  [
    'patterns',
    'Problem-Solving Patterns',
    'Recognize reusable techniques for coding questions.',
    'workflow',
  ],
  [
    'problems',
    'Coding Problems',
    'Multiple approaches in JavaScript, TypeScript and Python.',
    'code',
  ],
  [
    'reference',
    'Quick Reference',
    'Compact guides for everyday recall.',
    'book',
  ],
];
export function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
export function rankSearch(items, q) {
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return items
    .map((item) => {
      const title = item.title.toLowerCase(),
        hay = [title, item.description, item.tags?.join(' '), item.search]
          .join(' ')
          .toLowerCase();
      return {
        item,
        score: words.every((w) => hay.includes(w))
          ? words.reduce(
              (n, w) => n + (title === w ? 30 : title.includes(w) ? 12 : 1),
              0,
            )
          : -1,
      };
    })
    .filter((x) => x.score >= 0)
    .sort(
      (a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title),
    )
    .map((x) => x.item);
}
export function validSlug(s) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
}
