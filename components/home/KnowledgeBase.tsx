import Link from 'next/link';
import { Glyph } from '@/components/ui/Glyph';
import type { Entry } from '@/lib/content';
import { groups } from '@/lib/shared.mjs';
export function KnowledgeBase({ all }: { all: Entry[] }) {
  return (
    <>
      <h2 id="knowledge-base" className="section-title">
        Knowledge base
      </h2>
      <div className="cards">
        {groups
          .filter((g) => g[0] !== 'reference')
          .map(([id, title, desc, icon]) => (
            <Link className="category" href={`/${id}/`} key={id}>
              <span className="cat-icon">
                <Glyph name={icon} />
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="flex justify-between meta">
                <span>
                  {all.filter((a) => a.category === id).length} articles
                </span>
                <span>→</span>
              </div>
            </Link>
          ))}
      </div>
    </>
  );
}
