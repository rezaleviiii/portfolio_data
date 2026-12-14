import React from 'react';
import { Field, Input, Panel, SectionTitleFields } from '../fields.jsx';

export function ContactEditor({ draft, update }) {
  const c = draft.contact;
  const set = (patch) => update('contact', { ...c, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={c} onChange={(v) => set(v)} titleLabel="Kalimat ajakan" />

      <Panel title="Tautan kontak" desc="Hanya yang diisi yang akan tampil di website. Kosongkan bila tidak ingin menampilkannya.">
        <Field label="Email">
          <Input type="email" value={c.email} onChange={(e) => set({ email: e.target.value })} placeholder="nama@email.com" />
        </Field>
        <Field label="WhatsApp" hint="Boleh ditulis 0812… atau 62812…">
          <Input value={c.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} placeholder="0812xxxxxxx" />
        </Field>
        <Field label="LinkedIn">
          <Input value={c.linkedin} onChange={(e) => set({ linkedin: e.target.value })} placeholder="linkedin.com/in/namamu" />
        </Field>
        <Field label="GitHub">
          <Input value={c.github} onChange={(e) => set({ github: e.target.value })} placeholder="github.com/namamu" />
        </Field>
        <Field label="Kaggle">
          <Input value={c.kaggle} onChange={(e) => set({ kaggle: e.target.value })} placeholder="kaggle.com/namamu" />
        </Field>
        <Field label="Instagram">
          <Input value={c.instagram} onChange={(e) => set({ instagram: e.target.value })} placeholder="@namamu" />
        </Field>
      </Panel>
    </div>
  );
}
