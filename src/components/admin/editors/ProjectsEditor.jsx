import React from 'react';
import { uid } from '../../../lib/utils.js';
import { Field, ImageInput, Input, LinesInput, ListEditor, Panel, SectionTitleFields, Textarea } from '../fields.jsx';

export function ProjectsEditor({ draft, update }) {
  const projects = draft.projects;
  const set = (patch) => update('projects', { ...projects, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={projects} onChange={(v) => set(v)} titleLabel="Judul" />

      <Panel
        title="Daftar proyek"
        desc="Di website, proyek tampil sebagai foto dengan judul. Detail singkat baru muncul saat foto diklik."
      >
        <ListEditor
          items={projects.items}
          onChange={(items) => set({ items })}
          empty="Belum ada proyek. Tambahkan proyek pertamamu."
          makeItem={() => ({
            id: uid(),
            title: 'Proyek baru',
            category: '',
            description: '',
            metrics: [],
            image: '',
            link: '',
          })}
          addLabel="Tambah proyek"
          summary={(p) => p.title}
          renderItem={(p, patch) => (
            <>
              <ImageInput
                label="Foto atau tangkapan layar"
                value={p.image}
                onChange={(image) => patch({ image })}
                folder="proyek"
                hint="Rasio 4:3 paling pas. Bila kosong, tampil ilustrasi grafik otomatis."
              />
              <Field label="Judul (tampil sebagai caption foto)">
                <Input value={p.title} onChange={(e) => patch({ title: e.target.value })} />
              </Field>
              <Field label="Kategori (opsional)">
                <Input value={p.category} onChange={(e) => patch({ category: e.target.value })} placeholder="Deep learning" />
              </Field>
              <Field label="Deskripsi singkat" hint="Satu sampai dua kalimat. Tampil saat foto diklik.">
                <Textarea rows={3} value={p.description} onChange={(e) => patch({ description: e.target.value })} />
              </Field>
              <Field label="Hasil utama (opsional)" hint="Satu baris = satu label emas. Contoh: Akurasi 96,4%">
                <LinesInput rows={3} value={p.metrics || []} onChange={(metrics) => patch({ metrics })} />
              </Field>
              <Field label="Link untuk melihat project" hint="Google Drive, GitHub, Kaggle, dan sejenisnya. Muncul sebagai tombol “Lihat project”.">
                <Input value={p.link} onChange={(e) => patch({ link: e.target.value })} placeholder="https://drive.google.com/…" />
              </Field>
            </>
          )}
        />
      </Panel>
    </div>
  );
}
