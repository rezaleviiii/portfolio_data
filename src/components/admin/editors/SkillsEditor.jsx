import React, { useState } from 'react';
import { uploadImage } from '../../../lib/storage.js';
import { uid } from '../../../lib/utils.js';
import { SkillIcon } from '../../ui/SkillIcon.jsx';
import { Field, Input, ListEditor, Panel, SectionTitleFields } from '../fields.jsx';

function IconUpload({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      onChange(await uploadImage(file, 'ikon'));
    } catch {
      setError('Gagal mengunggah. Coba PNG yang lebih kecil.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="cursor-pointer rounded-lg border border-line px-3 py-2 text-sm hover:border-accent">
        {busy ? 'Mengunggah...' : 'Pilih gambar'}
        <input type="file" accept="image/png,image/webp,image/jpeg" className="hidden" onChange={pick} disabled={busy} />
      </label>
      {value && (
        <button type="button" onClick={() => onChange('')} className="text-sm text-muted underline">
          Hapus gambar
        </button>
      )}
      {error && <span className="text-sm text-red-400">{error}</span>}
    </div>
  );
}

export function SkillsEditor({ draft, update }) {
  const skills = draft.skills;
  const set = (patch) => update('skills', { ...skills, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={skills} onChange={(v) => set(v)} withDesc={false} titleLabel="Judul" />

      <Panel title="Daftar keahlian" desc="Urutan di sini adalah urutan tampil di website.">
        <ListEditor
          items={skills.items}
          onChange={(items) => set({ items })}
          makeItem={() => ({ id: uid(), name: 'Keahlian baru', icon: '' })}
          addLabel="Tambah keahlian"
          summary={(s) => s.name}
          renderItem={(s, patch) => (
            <>
              <Field label="Nama keahlian">
                <Input value={s.name} onChange={(e) => patch({ name: e.target.value })} />
              </Field>
              <Field
                label="Kode logo (opsional)"
                hint={
                  <>
                    Cari nama teknologi di{' '}
                    <a href="https://simpleicons.org" target="_blank" rel="noreferrer" className="text-accent underline">
                      simpleicons.org
                    </a>
                    , lalu salin kodenya (contoh: python, postgresql). Bila kosong atau tidak ditemukan, tampil singkatan nama.
                  </>
                }
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-bg">
                  <SkillIcon key={s.iconUrl || s.icon} slug={s.icon} name={s.name} url={s.iconUrl} />
                  </span>
                  <Input value={s.icon} placeholder="python" onChange={(e) => patch({ icon: e.target.value.trim().toLowerCase() })} />
                </div>
              </Field>
              <Field
              label="Unggah logo sendiri (opsional)"
              hint="Dipakai bila logo tidak ada di simpleicons.org dan menggantikan kode logo. Pakai PNG persegi, latar transparan, dan warna terang supaya terlihat di latar gelap."
              >
                <IconUpload value={s.iconUrl} onChange={(url) => patch({ iconUrl: url })} />
              </Field>
            </>
          )}
        />
      </Panel>
    </div>
  );
}
