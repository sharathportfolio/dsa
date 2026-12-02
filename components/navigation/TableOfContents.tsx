'use client';
import type { ShellController } from '@/hooks/useShellController';
export function TableOfContents({
  headings,
  active,
  jump,
  entries,
  font,
  setFont,
  setFocus,
  setHelp,
}: Pick<
  ShellController,
  | 'headings'
  | 'active'
  | 'jump'
  | 'entries'
  | 'font'
  | 'setFont'
  | 'setFocus'
  | 'setHelp'
>) {
  return (
    <aside className="toc" aria-label="Table of contents">
      {headings.length > 0 && (
        <>
          <p className="nav-label">On this page</p>
          {headings.map((h) => (
            <button
              className={`toc-item ${active === h.id ? 'active' : ''}`}
              key={h.id}
              onClick={() => jump(h.id)}
            >
              {h.text}
            </button>
          ))}
        </>
      )}
     
      <p className="nav-label">Reading controls</p>
      <div className="flex gap-2 items-center">
        <button
          className="icon-button"
          aria-label="Smaller text"
          onClick={() => setFont((f) => Math.max(12, f - 1))}
        >
          A−
        </button>
        <span className="muted text-xs">{font}px</span>
        <button
          className="icon-button"
          aria-label="Larger text"
          onClick={() => setFont((f) => Math.min(21, f + 1))}
        >
          A+
        </button>
      </div>
      <button className="right-link" onClick={() => setFocus((v) => !v)}>
        Focus mode
      </button>
      <button className="right-link" onClick={() => setHelp(true)}>
        Keyboard shortcuts
      </button>
    </aside>
  );
}
