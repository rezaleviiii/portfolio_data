import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { canSendMessageNow, submitMessage } from '../../lib/storage.js';
import { instagramUrl, safeUrl, whatsappUrl } from '../../lib/utils.js';

const inputClass =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

const pretty = (v) => String(v).replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

export function Contact() {
  const { data } = useSiteData();
  const c = data.contact;
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const links = [
    { label: 'Email', text: c.email, href: c.email ? `mailto:${c.email}` : '' },
    { label: 'WhatsApp', text: c.whatsapp, href: whatsappUrl(c.whatsapp) },
    { label: 'LinkedIn', text: pretty(c.linkedin), href: safeUrl(c.linkedin) },
    { label: 'GitHub', text: pretty(c.github), href: safeUrl(c.github) },
    { label: 'Kaggle', text: pretty(c.kaggle), href: safeUrl(c.kaggle) },
    { label: 'Instagram', text: c.instagram, href: instagramUrl(c.instagram) },
  ].filter((l) => l.href && l.text);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get('website')) {
      setState('sent'); // jebakan untuk bot: pura-pura berhasil
      return;
    }
    if (!canSendMessageNow()) {
      setError('Tunggu sebentar sebelum mengirim pesan lagi.');
      setState('error');
      return;
    }
    setState('sending');
    try {
      await submitMessage({
        name: String(form.get('name')).trim(),
        email: String(form.get('email')).trim(),
        message: String(form.get('message')).trim(),
      });
      setState('sent');
    } catch (err) {
      console.error(err);
      setError('Pesan belum terkirim. Coba lagi, atau hubungi lewat email.');
      setState('error');
    }
  };

  return (
    <section id="contact" className="border-t border-line bg-surface/30 py-16 md:py-24">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading title={c.title} desc={c.desc} />

          {links.length > 0 && (
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.label === 'Email' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <span className="text-muted">{l.label}</span>
                    <span className="flex min-w-0 items-center gap-2 text-ink group-hover:text-accent">
                      <span className="truncate">{l.text}</span>
                      <ArrowUpRight size={16} className="shrink-0" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {state === 'sent' ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="py-8 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-bg">
                    <Check size={22} />
                  </span>
                  <h3 className="font-display mt-5 text-2xl text-ink">Terima kasih, pesanmu sudah terkirim.</h3>
                  <p className="mt-2 text-ink/70">Saya akan membalas secepatnya.</p>
                  <button onClick={() => setState('idle')} className="mt-6 text-accent underline underline-offset-4">
                    Kirim pesan lain
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <h3 className="font-display text-2xl text-ink">Kirim pesan langsung</h3>

                  <label className="block">
                    <span className="mb-1.5 block text-sm text-muted">Nama</span>
                    <input name="name" required maxLength={100} autoComplete="name" className={inputClass} placeholder="Nama kamu" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm text-muted">Email</span>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={200}
                      autoComplete="email"
                      className={inputClass}
                      placeholder="nama@email.com"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm text-muted">Pesan</span>
                    <textarea
                      name="message"
                      required
                      maxLength={3000}
                      rows={5}
                      className={`${inputClass} resize-y`}
                      placeholder="Ceritakan singkat kebutuhan atau idemu"
                    />
                  </label>

                  {/* Jebakan bot: manusia tidak melihat kolom ini */}
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />

                  {state === 'error' && (
                    <p role="alert" className="text-sm text-red-300">
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
                    {state === 'sending' ? 'Mengirim…' : 'Kirim pesan'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
