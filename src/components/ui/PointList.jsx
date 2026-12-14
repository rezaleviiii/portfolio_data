import React from 'react';

/** Daftar poin dengan garis emas kecil sebagai penanda. */
export function PointList({ points = [], className = '' }) {
  if (!points.length) return null;
  return (
    <ul className={`space-y-2.5 text-ink/70 ${className}`}>
      {points.map((point, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
