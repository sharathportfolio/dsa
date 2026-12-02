import Link from 'next/link';
import type { Entry } from '@/lib/content';

export function HomeHero({ all }: { all: Entry[] }) {
  return (
    <div className="hero">
      <div className="flex justify-between items-center">
        <span className="eyebrow">
          Your complete guide to data structures and algorithms
        </span>
        <span className="pill">V1</span>
      </div>

      <h1>
        Learn. Understand.
        <br />
        <em>Recall.</em>
      </h1>

      <p>
        Master data structures and algorithms with clear explanations,
        practical examples, reusable problem-solving patterns, and
        reference implementations in JavaScript, TypeScript, and Python.
        Built for developers at every stage of their learning journey.
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        <Link className="button primary" href="/data-structures/">
          Start Learning →
        </Link>

        <Link
          className="button"
          href="/reference/complexity-cheat-sheet/"
        >
          Explore Cheat Sheet
        </Link>
      </div>

      <div className="meta mt-5">
        {all.length} reference articles · 3 programming languages · 8 quick references
      </div>
    </div>
  );
}