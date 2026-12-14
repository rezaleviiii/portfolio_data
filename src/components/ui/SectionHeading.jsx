import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.js';
import { SplitWords } from './SplitWords.jsx';

/**
 * Judul section. Kata-katanya naik satu per satu saat terlihat,
 * memakai gerak yang sama dengan nama di Hero agar terasa satu keluarga.
 */
export function SectionHeading({ title, desc }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.sh-word', {
          yPercent: 112,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [title] }
  );

  return (
    <div ref={ref} className="max-w-3xl">
      <h2 className="font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-medium leading-[1.1] text-ink">
        <SplitWords text={title} wordClass="sh-word" />
      </h2>
      {desc && <p className="mt-3 max-w-xl text-lg text-ink/65">{desc}</p>}
    </div>
  );
}
