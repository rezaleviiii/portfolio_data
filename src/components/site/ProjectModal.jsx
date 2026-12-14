import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { safeUrl } from '../../lib/utils.js';
import { ProjectArt, artKind } from './ProjectArt.jsx';
import { useScroll } from './SmoothScroll.jsx';

export function ProjectModal({ project, index, onClose }) {
  const { lenis } = useScroll();

  useEffect(() => {
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [lenis, onClose]);

  const link = safeUrl(project.link);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-bg/85" onClick={onClose} aria-hidden="true" />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-xl overflow-hidden rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
        initial={{ y: 48, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          onClick={onClose}
          autoFocus
          aria-label="Tutup"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-bg/85 text-ink transition-colors hover:text-accent"
        >
          <X size={18} />
        </button>

        <div data-lenis-prevent className="max-h-[92vh] overflow-y-auto overscroll-contain">
          {project.image ? (
            <img src={project.image} alt={project.title} className="aspect-[16/9] w-full object-cover object-top" />
          ) : (
            <ProjectArt kind={artKind(project, index)} variant={index} className="aspect-[16/8]" />
          )}

          <div className="p-6 sm:p-8">
            {project.category && <p className="text-sm text-muted">{project.category}</p>}
            <h3 className="font-display mt-1 text-[clamp(1.6rem,3.6vw,2.1rem)] leading-tight text-ink">{project.title}</h3>
            <p className="mt-4 text-ink/75">{project.description}</p>

            {project.metrics?.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.metrics.map((m) => (
                  <li key={m} className="rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-sm text-accent">
                    {m}
                  </li>
                ))}
              </ul>
            )}

            {link && (
              <a href={link} target="_blank" rel="noreferrer" className="btn btn-primary mt-7">
                Lihat project <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
