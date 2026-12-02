'use client';
import Link from 'next/link';
import { Glyph } from '@/components/ui/Glyph';
import type { ShellController } from '@/hooks/useShellController';
import { groups } from '@/lib/shared.mjs';
export function Sidebar({
  path,
  open,
  setOpen,
  entries,
  font,
  setFont,
}: Pick<
  ShellController,
  'path' | 'open' | 'setOpen' | 'entries' | 'font' | 'setFont'
>) {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <nav>
        <Link href="/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
          <Glyph name="home" /> Home
        </Link>
        <p className="nav-label">Knowledge base</p>
        {groups
          .filter((g) => g[0] !== 'reference')
          .map(([id, title, , icon]) => (
            <div key={id}>
              <div className="nav-row">
                <Link
                  href={`/${id}/`}
                  className={`nav-item ${path.startsWith('/' + id + '/') ? 'active' : ''}`}
                >
                  <Glyph name={icon} />
                  <span>{title}</span>
                </Link>
                <button
                  className="nav-toggle"
                  aria-label={`Toggle ${title}`}
                  aria-expanded={open.includes(id)}
                  onClick={() =>
                    setOpen((v) =>
                      v.includes(id) ? v.filter((x) => x !== id) : [...v, id],
                    )
                  }
                >
                  <Glyph
                    name={open.includes(id) ? 'down' : 'right'}
                    size={14}
                  />
                </button>
              </div>
              {open.includes(id) && (
                <div className="subnav">
                  {entries
                    .filter((a) => a.category === id)
                    .map((a) => (
                      <Link
                        key={a.href}
                        href={a.href}
                        aria-current={path === a.href ? 'page' : undefined}
                        className={`nav-item ${path === a.href ? 'active' : ''}`}
                      >
                        {a.title}
                      </Link>
                    ))}
                </div>
              )}
            </div>
          ))}
        <p className="nav-label">Quick reference</p>
        {entries
          .filter((a) => a.category === 'reference')
          .map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className={`nav-item ${path === a.href ? 'active' : ''}`}
            >
              <Glyph
                name={
                  a.slug === 'comparisons'
                    ? 'compare'
                    : a.slug === 'complexity-cheat-sheet'
                      ? 'table'
                      : 'book'
                }
              />
              {a.title}
            </Link>
          ))}
      </nav>
      <div className="mobile-reading">
        <p className="nav-label">Reading size</p>
        <div className="flex items-center gap-2">
          <button
            className="icon-button"
            aria-label="Decrease mobile reading font size"
            onClick={() => setFont((f) => Math.max(12, f - 1))}
          >
            A−
          </button>
          <span className="muted">{font}px</span>
          <button
            className="icon-button"
            aria-label="Increase mobile reading font size"
            onClick={() => setFont((f) => Math.min(21, f + 1))}
          >
            A+
          </button>
        </div>
      </div>
      <div className="sidebar-footer">
        <span className="green">●</span> Recall V3
        <br />
        Personal DSA reference
      </div>
    </aside>
  );
}
