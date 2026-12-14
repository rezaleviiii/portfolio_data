import React from 'react';
import { Field, ImageInput, Input, Panel } from '../fields.jsx';

export function ProfileEditor({ draft, update }) {
  const p = draft.profile;
  const set = (patch) => update('profile', { ...p, ...patch });

  return (
    <div className="space-y-6">
      <Panel title="Foto profil" desc="Tampil di bagian Tentang saya. Foto potret dengan wajah di bagian atas paling pas.">
        <ImageInput
          label="Foto"
          value={p.photo}
          onChange={(photo) => set({ photo })}
          folder="profil"
          shape="aspect-[4/5]"
          hint="Gambar otomatis dikecilkan agar website cepat dibuka."
        />
      </Panel>

      <Panel title="Identitas">
        <Field label="Nama lengkap" hint="Tampil sebagai judul besar di beranda.">
          <Input value={p.name} onChange={(e) => set({ name: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama singkat" hint="Tampil di menu atas dan inisial logo.">
            <Input value={p.shortName} onChange={(e) => set({ shortName: e.target.value })} />
          </Field>
          <Field label="Lokasi">
            <Input value={p.location} onChange={(e) => set({ location: e.target.value })} />
          </Field>
        </div>
      </Panel>

      <Panel title="Teks di beranda">
        <Field label="Status">
          <Input value={p.status} onChange={(e) => set({ status: e.target.value })} />
        </Field>
        <Field label="Sapaan" hint="Tampil dengan tulisan tangan di atas nama.">
          <Input value={p.greeting} onChange={(e) => set({ greeting: e.target.value })} />
        </Field>
        <Field label="Kalimat pengantar">
          <Input value={p.headline} onChange={(e) => set({ headline: e.target.value })} />
        </Field>
        <Field label="Tagline">
          <Input value={p.tagline} onChange={(e) => set({ tagline: e.target.value })} />
        </Field>
      </Panel>

      <Panel title="Curriculum vitae" desc="Bila diisi, tombol “Unduh CV” muncul di beranda dan footer.">
        <Field label="Tautan CV" hint="Tempel tautan PDF, misalnya dari Google Drive dengan akses “siapa saja yang memiliki link”.">
          <Input value={p.cvUrl} onChange={(e) => set({ cvUrl: e.target.value })} placeholder="https://…" />
        </Field>
      </Panel>
    </div>
  );
}
