import React from 'react';
import { Field, Panel, SectionTitleFields, Textarea } from '../fields.jsx';

export function AboutEditor({ draft, update }) {
  const about = draft.about;
  const set = (patch) => update('about', { ...about, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={about} onChange={(v) => set(v)} withDesc={false} titleLabel="Judul" />

      <Panel title="Tentang saya" desc="Pisahkan paragraf dengan satu baris kosong.">
        <Field label="Teks">
          <Textarea rows={10} value={about.body} onChange={(e) => set({ body: e.target.value })} />
        </Field>
      </Panel>
    </div>
  );
}
