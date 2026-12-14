import React from 'react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { initials, paragraphs } from '../../lib/utils.js';

export function About() {
  const { data } = useSiteData();
  const { about, profile: p } = data;

  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-line bg-surface lg:mx-0">
            {p.photo ? (
              <img
                src={p.photo}
                alt={`Foto ${p.name}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-7xl text-accent/60">{initials(p.shortName || p.name)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <SectionHeading title={about.title} />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-ink/75">
            {paragraphs(about.body).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
