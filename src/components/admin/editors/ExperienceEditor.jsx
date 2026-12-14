import React from 'react';
import { uid } from '../../../lib/utils.js';
import { Field, Input, LinesInput, ListEditor, Panel, SectionTitleFields } from '../fields.jsx';

const TYPES = ['Pekerjaan', 'Magang', 'Organisasi', 'Freelance', 'Kepanitiaan'];

export function ExperienceEditor({ draft, update }) {
  const exp = draft.experience;
  const set = (patch) => update('experience', { ...exp, ...patch });

  return (
    <div className="space-y-6">
      <SectionTitleFields value={exp} onChange={(v) => set(v)} withDesc={false} titleLabel="Judul" />

      <Panel title="Daftar pengalaman" desc="Urutkan dari yang terbaru di atas. Urutan di sini adalah urutan tampil.">
        <datalist id="experience-types">
          {TYPES.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>

        <ListEditor
          items={exp.items}
          onChange={(items) => set({ items })}
          makeItem={() => ({ id: uid(), type: 'Pekerjaan', role: 'Posisi', org: '', place: '', period: '', points: [] })}
          addLabel="Tambah pengalaman"
          summary={(x) => `${x.role}${x.org ? `  ·  ${x.org}` : ''}`}
          renderItem={(x, patch) => (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Jenis" hint="Pilih atau ketik sendiri.">
                  <Input list="experience-types" value={x.type} onChange={(e) => patch({ type: e.target.value })} />
                </Field>
                <Field label="Periode">
                  <Input value={x.period} onChange={(e) => patch({ period: e.target.value })} placeholder="Februari 2025 – Juli 2025" />
                </Field>
              </div>
              <Field label="Posisi">
                <Input value={x.role} onChange={(e) => patch({ role: e.target.value })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Perusahaan atau organisasi">
                  <Input value={x.org} onChange={(e) => patch({ org: e.target.value })} />
                </Field>
                <Field label="Penempatan (opsional)">
                  <Input value={x.place} onChange={(e) => patch({ place: e.target.value })} placeholder="Penempatan di …" />
                </Field>
              </div>
              <Field label="Tugas dan pencapaian" hint="Satu baris = satu poin.">
                <LinesInput rows={6} value={x.points || []} onChange={(points) => patch({ points })} />
              </Field>
            </>
          )}
        />
      </Panel>
    </div>
  );
}
