import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { ProjectArt, artKind } from './ProjectArt.jsx';
import { ProjectModal } from './ProjectModal.jsx';

// Kemiringan tiap foto dibuat berbeda-beda, seperti foto yang ditempel dengan tangan.
const TILTS = [-1.8, 1.2, -0.9, 1.9, -1.3];

export function Projects() {
  const { data } = useSiteData();
  const { title, desc, items } = data.projects;
  const [openIndex, setOpenIndex] = useState(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const current = openIndex !== null ? items[openIndex] : null;

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title={title} desc={desc} />

        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Lihat detail: ${project.title}`}
                style={{ '--tilt': `${TILTS[index % TILTS.length]}deg` }}
                className="group relative block w-full text-left"
              >
                {/* selotip emas */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rounded-[2px] bg-accent/80 ${
                    index % 2 === 0 ? '-rotate-3' : 'rotate-2'
                  }`}
                />
                <figure className="rounded-md bg-ink p-3 pb-5 transition-transform duration-500 ease-out [transform:rotate(var(--tilt))] group-hover:[transform:rotate(0deg)_translateY(-6px)] group-focus-visible:[transform:rotate(0deg)_translateY(-6px)]">
                  <div className="overflow-hidden rounded-[3px] bg-surface">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover object-top"
                      />
                    ) : (
                      <ProjectArt kind={artKind(project, index)} variant={index} className="aspect-[4/3]" />
                    )}
                  </div>
                  <figcaption className="font-display px-1 pt-4 text-[1.2rem] leading-snug text-bg">{project.title}</figcaption>
                </figure>
              </button>
            </li>
          ))}
        </ul>

        {items.length === 0 && <p className="mt-12 text-muted">Proyek akan segera ditambahkan.</p>}
      </div>

      <AnimatePresence>
        {current && <ProjectModal key={current.id} project={current} index={openIndex} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
