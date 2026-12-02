import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { groups } from './shared.mjs';
export type Variant = {
  label: string;
  time: string;
  space: string;
  explanation: string;
  code: Record<string, string>;
};
export type Entry = {
  title: string;
  description: string;
  category: string;
  slug: string;
  href: string;
  tags: string[];
  difficulty?: string;
  number?: number;
  sourceUrl?: string;
  updated?: string;
  summary: string;
  related: string[];
  format: string;
  search?: string;
};
export type Article = Entry & {
  body: string;
  raw: string;
  original?: string;
  variants: Variant[];
};
const base = path.join(process.cwd(), 'content');
export function allArticles(): Article[] {
  return groups.flatMap(([category]) => {
    const dir = path.join(base, category);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(md|mdx|txt)$/.test(f) && !f.includes('.original.'))
      .map((f) => {
        const raw = fs.readFileSync(path.join(dir, f), 'utf8');
        const { data, content } = matter(raw);
        const slug = f.replace(/\.(md|mdx|txt)$/, '');
        const codePath = path.join(dir, slug + '.solutions.json');
        const originalPath = ['.original.md', '.original.txt']
          .map((x) => path.join(dir, slug + x))
          .find((p) => fs.existsSync(p));
        return {
          title: data.title || slug.replace(/-/g, ' '),
          description: data.description || '',
          category,
          slug,
          href: `/${category}/${slug}/`,
          tags: data.tags || [],
          difficulty: data.difficulty,
          number: data.number,
          sourceUrl: data.sourceUrl,
          updated: data.updated ? String(data.updated).slice(0, 10) : undefined,
          summary: data.summary || data.description || '',
          related: data.related || [],
          format: f.split('.').pop()!,
          body: content,
          raw,
          original: originalPath
            ? fs.readFileSync(originalPath, 'utf8')
            : undefined,
          variants: fs.existsSync(codePath)
            ? JSON.parse(fs.readFileSync(codePath, 'utf8'))
            : [],
        };
      })
      .sort(
        (a, b) =>
          (a.number ?? 0) - (b.number ?? 0) || a.title.localeCompare(b.title),
      );
  });
}
export function index(): Entry[] {
  return allArticles().map(({ body, raw, original, variants, ...n }) => ({
    ...n,
    search: [body, JSON.stringify(variants)].join(' '),
  }));
}
export function article(category: string, slug: string) {
  return allArticles().find((a) => a.category === category && a.slug === slug);
}
