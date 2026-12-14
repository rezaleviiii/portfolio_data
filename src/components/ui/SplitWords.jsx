import React from 'react';

/**
 * Memecah teks menjadi kata-kata bertopeng, siap dianimasikan GSAP
 * (kata naik dari bawah garis). Teks asli tetap tersedia untuk pembaca layar.
 */
export function SplitWords({ text = '', wordClass = 'split-word' }) {
  const words = String(text).split(' ').filter(Boolean);
  return (
    <span aria-label={text}>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden px-[0.04em] -mx-[0.04em] pb-[0.18em] -mb-[0.18em] align-bottom" aria-hidden="true">
            <span className={`${wordClass} inline-block will-change-transform`}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}
