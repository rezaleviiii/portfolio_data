import React from 'react';
import { uid } from '../../../lib/utils.js';
import { Field, Input, ListEditor, Panel, SectionTitleFields } from '../fields.jsx';

export function EducationEditor({ draft, update }) {
  const edu = draft.education;
  const set = (patch) => update('education', { ...edu, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={edu} onChange={(v) => set(v)} withDesc={false} titleLabel="Judul" />

      <Panel title="Riwayat pendidikan">
        <ListEditor
          items={edu.items}
          onChange={(items) => set({ items })}
          makeItem={() => ({ id: uid(), school: 'Nama kampus', degree: '', gpa: '', period: '' })}
          addLabel="Tambah pendidikan"
          summary={(e) => e.school}
          renderItem={(e, patch) => (
            <>
              <Field label="Nama kampus atau sekolah">
                <Input value={e.school} onChange={(ev) => patch({ school: ev.target.value })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Program studi">
                  <Input value={e.degree} onChange={(ev) => patch({ degree: ev.target.value })} />
                </Field>
                <Field label="IPK atau nilai (opsional)">
                  <Input value={e.gpa} onChange={(ev) => patch({ gpa: ev.target.value })} placeholder="IPK 3,74 / 4,00" />
                </Field>
              </div>
              <Field label="Periode">
                <Input value={e.period} onChange={(ev) => patch({ period: ev.target.value })} placeholder="September 2022 – April 2026" />
              </Field>
            </>
          )}
        />
      </Panel>
    </div>
  );
}
