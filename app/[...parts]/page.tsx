import { notFound } from 'next/navigation';
import { allArticles, article } from '@/lib/content';
import { groups } from '@/lib/shared.mjs';
import { CategoryList } from '@/components/catalog/CategoryList';
import { ArticlePage } from '@/components/reader/ArticlePage';
import type { Metadata } from 'next';
type Props = { params: Promise<{ parts: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...groups.map(([id]) => ({ parts: [id] })),
    ...allArticles().map((a) => ({ parts: [a.category, a.slug] })),
  ];
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { parts } = await params;
  const a = article(parts[0], parts[1]);
  const g = groups.find((x) => x[0] === parts[0]);
  return {
    title: a?.title || g?.[1] || 'Recall',
    description: a?.description || g?.[2],
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: '/' + parts.join('/') + '/' } }
      : {}),
  };
}
export default async function Page({ params }: Props) {
  const { parts } = await params;
  const g = groups.find((x) => x[0] === parts[0]);
  if (!g) notFound();
  const list = allArticles().filter((x) => x.category === g[0]);
  if (parts.length === 1)
    return (
      <>
        <div className="eyebrow">Knowledge base</div>
        <h1>{g[1]}</h1>
        <p className="lede">{g[2]}</p>
        <CategoryList
          entries={list.map(({ body, raw, original, variants, ...x }) => x)}
          problems={g[0] === 'problems'}
        />
      </>
    );
  const a = article(parts[0], parts[1]);
  if (!a || parts.length !== 2) notFound();
  return <ArticlePage a={a} g={g} list={list} />;
}
