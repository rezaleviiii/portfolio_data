import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Eye, FileText, FolderKanban, GraduationCap, Inbox, LogOut, Mail, Settings, TriangleAlert, User, Wrench } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { fetchMessages, loadContent } from '../../lib/storage.js';
import { withDefaults } from '../../lib/content.js';
import { clone } from '../../lib/utils.js';
import { navigate } from '../../lib/nav.js';
import { Loader } from '../ui/Loader.jsx';
import { useToast } from './toast.jsx';
import { ProfileEditor } from './editors/ProfileEditor.jsx';
import { AboutEditor } from './editors/AboutEditor.jsx';
import { SkillsEditor } from './editors/SkillsEditor.jsx';
import { ProjectsEditor } from './editors/ProjectsEditor.jsx';
import { EducationEditor } from './editors/EducationEditor.jsx';
import { ExperienceEditor } from './editors/ExperienceEditor.jsx';
import { ContactEditor } from './editors/ContactEditor.jsx';
import { MessagesEditor } from './editors/MessagesEditor.jsx';
import { SettingsEditor } from './editors/SettingsEditor.jsx';

const TABS = [
  { id: 'profil', label: 'Profil dan beranda', icon: User },
  { id: 'tentang', label: 'About', icon: FileText },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'keahlian', label: 'Skill', icon: Wrench },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'proyek', label: 'Project', icon: FolderKanban },
  { id: 'kontak', label: 'Kontak', icon: Mail },
  { id: 'pesan', label: 'Pesan masuk', icon: Inbox },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export function AdminPanel() {
  const { data, save, logout, changePassword, mode, email } = useSiteData();
  const notify = useToast();

  const [base, setBase] = useState(null); // versi terakhir yang tersimpan
  const [draft, setDraft] = useState(null); // versi yang sedang diedit
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('profil');
  const [messages, setMessages] = useState(null);
  const [messagesLoading, setMessagesLoading] = useState(true);

  /* Ambil data terbaru dari database dulu, supaya tidak menimpa perubahan dari perangkat lain. */
  useEffect(() => {
    let alive = true;
    loadContent()
      .then((remote) => {
        if (!alive) return;
        const fresh = withDefaults(remote);
        setBase(clone(fresh));
        setDraft(clone(fresh));
      })
      .catch(() => {
        if (!alive) return;
        setBase(clone(data));
        setDraft(clone(data));
        notify('Tidak bisa memuat data terbaru. Memakai data yang tersimpan di perangkat ini.', 'error');
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let alive = true;
    fetchMessages()
      .then((list) => alive && setMessages(list))
      .catch(() => alive && setMessages([]))
      .finally(() => alive && setMessagesLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const dirty = useMemo(() => Boolean(draft && base && JSON.stringify(draft) !== JSON.stringify(base)), [draft, base]);
  const hasSampleText = useMemo(() => Boolean(draft) && JSON.stringify(draft).includes('Contoh:'), [draft]);
  const unread = messages ? messages.filter((m) => !m.is_read).length : 0;

  const update = useCallback((section, value) => setDraft((d) => ({ ...d, [section]: value })), []);

  const doSave = useCallback(async () => {
    if (!draft || saving) return;
    setSaving(true);
    const res = await save(draft);
    setSaving(false);
    if (res.ok) {
      setBase(clone(draft));
      notify('Tersimpan. Website sudah diperbarui.');
    } else {
      notify(res.error, 'error');
    }
  }, [draft, saving, save, notify]);

  /* Ctrl/Cmd + S untuk menyimpan, dan peringatan bila menutup tab saat ada perubahan. */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        doSave();
      }
    };
    const onBeforeUnload = (e) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [doSave, dirty]);

  const leaveToSite = () => {
    if (dirty && !window.confirm('Ada perubahan yang belum disimpan. Tetap keluar?')) return;
    navigate('/');
  };
  const doLogout = async () => {
    if (dirty && !window.confirm('Ada perubahan yang belum disimpan. Tetap keluar?')) return;
    await logout();
    navigate('/');
  };

  if (!draft) return <Loader />;

  const active = TABS.find((t) => t.id === tab);
  const shared = { draft, update };

  const editors = {
    profil: <ProfileEditor {...shared} />,
    tentang: <AboutEditor {...shared} />,
    education: <EducationEditor {...shared} />,
    keahlian: <SkillsEditor {...shared} />,
    experience: <ExperienceEditor {...shared} />,
    proyek: <ProjectsEditor {...shared} />,
    kontak: <ContactEditor {...shared} />,
    pesan: <MessagesEditor messages={messages} setMessages={setMessages} loading={messagesLoading} />,
    pengaturan: (
      <SettingsEditor {...shared} replaceDraft={setDraft} changePassword={changePassword} mode={mode} email={email} />
    ),
  };

  const NavItem = ({ t, compact }) => (
    <button
      onClick={() => setTab(t.id)}
      aria-current={tab === t.id ? 'page' : undefined}
      className={`flex items-center gap-3 whitespace-nowrap rounded-xl text-[15px] transition-colors ${
        compact ? 'px-4 py-2.5' : 'w-full px-4 py-2.5 text-left'
      } ${tab === t.id ? 'bg-surface2 text-ink' : 'text-muted hover:bg-surface2/60 hover:text-ink'}`}
    >
      <t.icon size={17} className={tab === t.id ? 'text-accent' : ''} />
      {t.label}
      {t.id === 'pesan' && unread > 0 && (
        <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-bg">{unread}</span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      {/* Sidebar desktop */}
      <aside className="hidden flex-col border-r border-line bg-surface/40 p-5 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="mb-8 px-2">
          <p className="font-display text-xl text-ink">Panel admin</p>
          <p className="mt-0.5 text-sm text-muted">{mode === 'supabase' ? 'Terhubung ke Supabase' : 'Mode lokal'}</p>
        </div>
        <nav className="flex-1 space-y-1">
          {TABS.map((t) => (
            <NavItem key={t.id} t={t} />
          ))}
        </nav>
        <div className="space-y-1 border-t border-line pt-4">
          <button onClick={leaveToSite} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-[15px] text-muted transition-colors hover:bg-surface2/60 hover:text-ink">
            <Eye size={17} /> Lihat website
          </button>
          <button onClick={doLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-[15px] text-muted transition-colors hover:bg-surface2/60 hover:text-ink">
            <LogOut size={17} /> Keluar
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-8">
            <div className="min-w-0">
              <h1 className="font-display truncate text-xl text-ink sm:text-2xl">{active.label}</h1>
              <p className={`text-[13px] ${dirty ? 'text-accent' : 'text-muted'}`}>
                {dirty ? 'Ada perubahan yang belum disimpan' : 'Semua perubahan sudah tersimpan'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button onClick={leaveToSite} className="btn-sm lg:hidden" aria-label="Lihat website">
                <Eye size={16} />
              </button>
              <button onClick={doSave} disabled={!dirty || saving} className="btn-sm-primary">
                {saving ? 'Menyimpan…' : 'Simpan'}
              </button>
            </div>
          </div>

          {/* Tab untuk layar kecil */}
          <nav className="flex gap-1 overflow-x-auto border-t border-line px-3 py-2 lg:hidden" aria-label="Bagian admin">
            {TABS.map((t) => (
              <NavItem key={t.id} t={t} compact />
            ))}
            <button onClick={doLogout} className="flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-[15px] text-muted">
              <LogOut size={17} /> Keluar
            </button>
          </nav>
        </header>

        <main className="mx-auto max-w-3xl px-4 py-8 pb-28 sm:px-8">
          {mode === 'local' && (
            <p className="mb-6 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
              <span className="text-ink/90">Mode lokal:</span> Supabase belum dihubungkan, jadi perubahan hanya tersimpan di browser
              ini dan tidak terlihat oleh pengunjung lain. Ikuti README untuk menghubungkannya.
            </p>
          )}
          {hasSampleText && (
            <p className="mb-6 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm leading-relaxed text-ink/85">
              <TriangleAlert size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>
                Masih ada teks berawalan “Contoh:” di isi website. Ganti dengan isi milikmu sebelum dipublikasikan.
              </span>
            </p>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {editors[tab]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
