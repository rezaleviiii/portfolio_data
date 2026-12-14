import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.js';

/** Garis emas tipis di atas layar yang memanjang mengikuti gulir halaman. */
export function ScrollProgress() {
  const bar = useRef(null);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
    </div>
  );
}
