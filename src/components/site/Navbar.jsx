import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { initials } from '../../lib/utils.js';
import { useScroll } from './SmoothScroll.jsx';
import { NAV_LINKS } from './navLinks.js';

const LINKS = NAV_LINKS;

export function Navbar() {
  const { data } = useSiteData();
  const { scrollTo } = useScroll();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(['top', ...LINKS.map((l) => l.id), 'contact', 'footer']);

  const go = (id) => {
    setOpen(false);
    scrollTo(id === 'top' ? 0 : `#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-line bg-bg/90 py-2 pl-2 pr-2"
      >
        <button onClick={() => go('top')} className="flex items-center gap-3 rounded-full pr-3" aria-label="Ke atas">
          {data.profile.photo ? (
            <img
              src={data.profile.photo}
              alt=""
              decoding="async"
              className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-accent/70"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-bg">
              {initials(data.profile.shortName || data.profile.name)}
            </span>
          )}
          <span className="hidden text-[15px] font-medium text-ink sm:block">{data.profile.shortName}</span>
        </button>

        <ul className="hidden items-center md:flex">
          {LINKS.map((link) => (
            <li key={link.id} className="relative">
              <button
                onClick={() => go(link.id)}
                className={`relative z-10 rounded-full px-4 py-2 text-[15px] transition-colors ${
                  active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-surface2"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={() => go('contact')} className="btn btn-primary hidden !px-5 !py-2 !text-sm md:inline-flex">
            Hubungi saya
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-4xl rounded-3xl border border-line bg-surface p-3 md:hidden"
          >
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className="block w-full rounded-2xl px-4 py-3 text-left text-lg text-ink hover:bg-surface2"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
