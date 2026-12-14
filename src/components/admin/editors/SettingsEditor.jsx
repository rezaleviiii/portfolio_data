import React, { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { defaultData } from '../../../data/defaultData.js';
import { withDefaults } from '../../../lib/content.js';
import { clone } from '../../../lib/utils.js';
import { Field, Input, Panel, Textarea } from '../fields.jsx';
import { useToast } from '../toast.jsx';

function downloadJson(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function SettingsEditor({ draft, update, replaceDraft, changePassword, mode, email }) {
  const notify = useToast();
  const fileRef = useRef(null);
  const [pw, setPw] = useState('');
  const [resetArmed, setResetArmed] = useState(false);
  const meta = draft.meta;

  const submitPassword = async (e) => {
    e.preventDefault();
    const min = mode === 'supabase' ? 8 : 4;
    if (pw.length < min) {
      notify(`Password minimal ${min} karakter.`, 'error');
      return;
    }
    const res = await changePassword(pw);
    if (res.ok) {
      setPw('');
      notify('Password berhasil diganti.');
    } else {
      notify(res.error || 'Gagal mengganti password.', 'error');
    }
  };

  const importBackup = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (typeof parsed !== 'object' || parsed === null || !parsed.profile) throw new Error('format');
      replaceDraft(withDefaults(parsed));
      notify('Cadangan dimuat. Klik Simpan untuk menerapkannya.');
    } catch {
      notify('File cadangan tidak valid.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <Panel title="Judul dan deskripsi website" desc="Tampil di tab browser dan di hasil pencarian Google.">
        <Field label="Judul halaman">
          <Input value={meta.title} onChange={(e) => update('meta', { ...meta, title: e.target.value })} />
        </Field>
        <Field
          label="Deskripsi"
          hint="Satu sampai dua kalimat. Catatan: mesin pencari membaca teks awal dari file index.html, jadi ubah juga di sana bila nama berubah."
        >
          <Textarea rows={3} value={meta.description} onChange={(e) => update('meta', { ...meta, description: e.target.value })} />
        </Field>
      </Panel>

      <Panel
        title="Ganti password"
        desc={mode === 'supabase' ? `Akun yang sedang masuk: ${email || '-'}` : 'Mode lokal: password hanya berlaku di browser ini.'}
      >
        <form onSubmit={submitPassword} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Field label="Password baru" className="flex-1">
            <Input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          </Field>
          <button type="submit" className="btn-sm-primary justify-center">
            Ganti password
          </button>
        </form>
      </Panel>

      <Panel title="Cadangan data" desc="Simpan salinan seluruh isi website sebagai file, atau pulihkan dari file cadangan.">
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-sm" onClick={() => downloadJson(draft, `cadangan-portofolio-${new Date().toISOString().slice(0, 10)}.json`)}>
            <Download size={16} /> Unduh cadangan
          </button>
          <button type="button" className="btn-sm" onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Pulihkan dari cadangan
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importBackup} />
        </div>
      </Panel>

      <Panel title="Kembalikan ke isi contoh" desc="Mengganti semua isi dengan teks contoh awal. Baru berlaku setelah kamu klik Simpan.">
        {resetArmed ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-red-300">Yakin? Semua isi di editor akan diganti.</span>
            <button
              type="button"
              className="btn-sm !border-red-300/50 !text-red-300"
              onClick={() => {
                replaceDraft(clone(defaultData));
                setResetArmed(false);
                notify('Isi contoh dimuat. Klik Simpan untuk menerapkannya.');
              }}
            >
              Ya, kembalikan
            </button>
            <button type="button" className="btn-sm" onClick={() => setResetArmed(false)}>
              Batal
            </button>
          </div>
        ) : (
          <button type="button" className="btn-sm" onClick={() => setResetArmed(true)}>
            <RotateCcw size={16} /> Kembalikan isi contoh
          </button>
        )}
      </Panel>
    </div>
  );
}
