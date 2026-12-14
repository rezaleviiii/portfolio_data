import React from 'react';
import { uid } from '../../../lib/utils.js';
import { SkillIcon } from '../../ui/SkillIcon.jsx';
import { Field, Input, ListEditor, Panel, SectionTitleFields } from '../fields.jsx';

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
                    <SkillIcon key={s.icon} slug={s.icon} name={s.name} />
                  </span>
                  <Input value={s.icon} placeholder="python" onChange={(e) => patch({ icon: e.target.value.trim().toLowerCase() })} />
                </div>
              </Field>
            </>
          )}
        />
      </Panel>
    </div>
  );
}
