import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../../lib/gsap.js';

const ScrollContext = createContext({ lenis: null, scrollTo: () => {} });

/**
 * Lenis memberi gulir yang halus. Lenis dihubungkan ke ticker GSAP supaya
 * animasi ScrollTrigger tetap sinkron dengan posisi gulir.
 */
export function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let instance = null;
    let tick = null;

    if (!reduce) {
      // lerp = seberapa cepat posisi "mengejar" target. Makin kecil makin meluncur.
      instance = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true });
      instance.on('scroll', ScrollTrigger.update);
      tick = (time) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target) => {
      if (lenis) {
        lenis.scrollTo(target, { offset: target === 0 ? 0 : -72, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
      } else if (target === 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenis]
  );

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export const useScroll = () => useContext(ScrollContext);
