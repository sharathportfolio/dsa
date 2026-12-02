import Link from 'next/link';
import type { Entry } from '@/lib/content';
export function QuickReference({ all }: { all: Entry[] }) {
  return (
    <>
      <h2 id="quick-reference" className="section-title">
        Quick reference
      </h2>
      <div className="cards">
        {all
          .filter((a) => a.category === 'reference')
          .map((a) => (
            <Link key={a.href} href={a.href} className="category">
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <span className="green text-xs">Open reference →</span>
            </Link>
          ))}
      </div>
    </>
  );
}
