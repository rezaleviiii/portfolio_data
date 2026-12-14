import React, { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap.js';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { PointList } from '../ui/PointList.jsx';

export function Experience() {
  const { data } = useSiteData();
  const { title, desc, items } = data.experience;
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Garis emas memanjang mengikuti gulir; tiap titik menyala saat dilewati.
        gsap.fromTo(
          '.tl-progress',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.tl-list', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 },
          }
        );
        gsap.utils.toArray('.tl-item').forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: 'top 68%',
            onEnter: () => item.classList.add('is-on'),
            onLeaveBack: () => item.classList.remove('is-on'),
            // bila halaman dibuka di tengah (mis. lewat tautan), titik di atasnya ikut menyala
            onRefresh: (self) => self.progress > 0 && item.classList.add('is-on'),
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.tl-progress', { scaleY: 1 });
        gsap.utils.toArray('.tl-item').forEach((item) => item.classList.add('is-on'));
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [items.length] }
  );

  return (
    <section id="experience" ref={root} className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title={title} desc={desc} />

        <ol className="tl-list relative mt-12">
          <span aria-hidden="true" className="absolute bottom-2 left-3 top-2 w-px bg-line md:left-[13rem]" />
          <span
            aria-hidden="true"
            className="tl-progress absolute bottom-2 left-3 top-2 w-px origin-top bg-accent md:left-[13rem]"
          />

          {items.map((item) => (
            <li
              key={item.id}
              className="tl-item group relative grid grid-cols-[1.5rem_1fr] gap-x-5 pb-10 last:pb-0 md:grid-cols-[11rem_1.5rem_1fr]"
            >
              <p className="hidden pt-1 text-right text-[15px] leading-snug text-muted md:block">{item.period}</p>

              <span className="relative z-10 mt-2 h-3.5 w-3.5 justify-self-center rounded-full border-2 border-lineStrong bg-bg transition-colors duration-500 group-[.is-on]:border-accent group-[.is-on]:bg-accent" />

              <div className="opacity-50 transition-opacity duration-500 group-[.is-on]:opacity-100">
                <p className="text-sm text-accent">
                  {item.type}
                  <span className="text-muted md:hidden">{item.period ? `, ${item.period}` : ''}</span>
                </p>
                <h3 className="font-display mt-1 text-2xl text-ink md:text-[1.7rem]">{item.role}</h3>
                {item.org && (
                  <p className="mt-1 text-ink/85">
                    {item.org}
                    {item.place && <span className="text-muted">{`, ${item.place}`}</span>}
                  </p>
                )}
                <PointList points={item.points} className="mt-4 max-w-2xl" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
