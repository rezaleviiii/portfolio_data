import React from 'react';
import { ArrowUp, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { navigate } from '../../lib/nav.js';
import { useTapCounter } from '../../hooks/useHiddenAdminTrigger.js';
import { initials, instagramUrl, safeUrl, whatsappUrl } from '../../lib/utils.js';
import { useScroll } from './SmoothScroll.jsx';
import { NAV_LINKS } from './navLinks.js';

/*
 * Footer sengaja dibuat terang (warna krem) agar kontras dengan bagian atas yang gelap,
 * seperti lembar kertas di dasar halaman.
 */
export function Footer() {
  const { data } = useSiteData();
  const { profile: p, contact: c } = data;
  const { scrollTo } = useScroll();
  const cv = safeUrl(p.cvUrl);
  const onSecretTap = useTapCounter(() => navigate('/admin'));

  const links = [
    { label: 'Email', href: c.email ? `mailto:${c.email}` : '' },
    { label: 'LinkedIn', href: safeUrl(c.linkedin) },
    { label: 'GitHub', href: safeUrl(c.github) },
    { label: 'Kaggle', href: safeUrl(c.kaggle) },
    { label: 'Instagram', href: instagramUrl(c.instagram) },
    { label: 'WhatsApp', href: whatsappUrl(c.whatsapp) },
  ].filter((l) => l.href);

  const menu = [...NAV_LINKS, { id: 'contact', label: 'Contact' }];
  const linkClass = 'underline-offset-4 decoration-accent decoration-2 hover:underline';

  return (
    <footer id="footer" className="rounded-t-[2rem] bg-ink text-bg md:rounded-t-[3rem]">
      <div className="container-x pb-8 pt-14 md:pt-16">
        <p className="font-hand -rotate-2 text-[clamp(2.2rem,5vw,3.4rem)] leading-none">Terima kasih sudah mampir!</p>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bg font-display text-base font-semibold text-ink">
                {initials(p.shortName || p.name)}
              </span>
              <span className="font-display text-2xl">{p.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-bg/70">{p.headline}</p>
            {p.location && (
              <p className="mt-3 flex items-center gap-2 text-[15px] text-bg/60">
                <MapPin size={15} /> {p.location}
              </p>
            )}
            {cv && (
              <a
                href={cv}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-bg/30 px-4 py-2 text-sm transition-colors hover:bg-bg hover:text-ink"
              >
                <Download size={16} /> Unduh CV
              </a>
            )}
          </div>

          <nav className="md:col-span-3" aria-label="Menu footer">
            <h3 className="text-sm text-bg/55">Menu</h3>
            <ul className="mt-4 space-y-2.5">
              {menu.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollTo(`#${l.id}`)} className={linkClass}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="text-sm text-bg/55">Terhubung</h3>
            {links.length > 0 ? (
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.label === 'Email' ? undefined : '_blank'}
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 ${linkClass}`}
                    >
                      {l.label} <ArrowUpRight size={15} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <button onClick={() => scrollTo('#contact')} className={`mt-4 ${linkClass}`}>
                Kirim pesan
              </button>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-bg/15 pt-6 text-sm text-bg/60 sm:flex-row sm:items-center sm:justify-between">
          <p onClick={onSecretTap} className="select-none">
            © {new Date().getFullYear()} {p.name}. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <button onClick={() => scrollTo(0)} className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
              Kembali ke atas <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
