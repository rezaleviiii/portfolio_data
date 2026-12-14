import React, { useRef } from 'react';
import { Download } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap.js';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SplitWords } from '../ui/SplitWords.jsx';
import { safeUrl } from '../../lib/utils.js';
import { HeroChart } from './HeroChart.jsx';
import { useScroll } from './SmoothScroll.jsx';

export function Hero() {
  const { data } = useSiteData();
  const { profile: p } = data;
  const { scrollTo } = useScroll();
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('[data-h="pill"]', { y: 14, opacity: 0, duration: 0.6 })
          .from('.hero-word', { yPercent: 115, duration: 1.05, stagger: 0.1 }, '-=0.3')
          .from('[data-h="fade"]', { y: 18, opacity: 0, duration: 0.8, stagger: 0.09 }, '-=0.75')
          .from('[data-h="card"]', { y: 40, opacity: 0, duration: 1.1 }, 0.2);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const cv = safeUrl(p.cvUrl);

  return (
    <section id="top" ref={root} className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="graph-paper pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="graph-fade pointer-events-none absolute inset-0" />

      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p
            data-h="pill"
            className="flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {p.status}
          </p>

          <p data-h="fade" className="font-hand mt-8 block w-fit -rotate-2 text-[2rem] leading-none text-accent">
            {p.greeting}
          </p>
          <h1 className="font-display mt-1 text-[clamp(2.9rem,7.6vw,5.8rem)] font-medium leading-[0.98] text-ink">
            <SplitWords text={p.name} wordClass="hero-word" />
          </h1>

          <p data-h="fade" className="font-display mt-6 max-w-xl text-balance text-[1.3rem] leading-snug text-ink/90">
            {p.headline}
          </p>
          <p data-h="fade" className="mt-3 max-w-xl text-pretty text-lg text-ink/65">
            {p.tagline}
          </p>

          <div data-h="fade" className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => scrollTo('#projects')}>
              Lihat proyek
            </button>
            {cv ? (
              <a className="btn btn-ghost" href={cv} target="_blank" rel="noreferrer">
                <Download size={16} /> Unduh CV
              </a>
            ) : (
              <button className="btn btn-ghost" onClick={() => scrollTo('#contact')}>
                Hubungi saya
              </button>
            )}
          </div>
        </div>

        <div data-h="card" className="lg:col-span-5">
          <HeroChart />
        </div>
      </div>
    </section>
  );
}
