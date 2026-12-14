import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUp, ChevronDown, ImagePlus, LoaderCircle, Plus, Trash2 } from 'lucide-react';
import { uploadImage } from '../../lib/storage.js';
import { useToast } from './toast.jsx';

const base =
  'w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20';

export const Input = forwardRef(function Input({ className = '', ...props }, ref) {
  return <input ref={ref} className={`${base} ${className}`} {...props} />;
});

export const Textarea = forwardRef(function Textarea({ className = '', rows = 4, ...props }, ref) {
  return <textarea ref={ref} rows={rows} className={`${base} resize-y ${className}`} {...props} />;
});

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[13px] text-muted/80">{hint}</span>}
    </label>
  );
}

/** Kotak pengelompokan di dalam editor. */
export function Panel({ title, desc, children }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      {title && <h3 className="font-display text-xl text-ink">{title}</h3>}
      {desc && <p className="mt-1 text-sm text-muted">{desc}</p>}
      <div className={`space-y-4 ${title ? 'mt-5' : ''}`}>{children}</div>
    </section>
  );
}

/** Daftar teks dipisah koma, mis. "Python, Pandas". Aman diketik karena menyimpan teks mentah. */
export function CsvInput({ value = [], onChange, ...props }) {
  const parse = (s) => s.split(',').map((t) => t.trim()).filter(Boolean);
  const [raw, setRaw] = useState(() => value.join(', '));
  useEffect(() => {
    if (parse(raw).join('|') !== value.join('|')) setRaw(value.join(', '));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <Input
      {...props}
      value={raw}
      onChange={(e) => {
        setRaw(e.target.value);
        onChange(parse(e.target.value));
      }}
    />
  );
}

/** Satu baris teks = satu poin. Aman diketik karena menyimpan teks mentah. */
export function LinesInput({ value = [], onChange, rows = 4, ...props }) {
  const parse = (s) => s.split('\n').map((t) => t.trim()).filter(Boolean);
  const [raw, setRaw] = useState(() => value.join('\n'));
  useEffect(() => {
    if (parse(raw).join('\n') !== value.join('\n')) setRaw(value.join('\n'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <Textarea
      {...props}
      rows={rows}
      value={raw}
      onChange={(e) => {
        setRaw(e.target.value);
        onChange(parse(e.target.value));
      }}
    />
  );
}

export function IconButton({ label, children, className = '', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface2 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/** Hapus dengan dua langkah supaya tidak terhapus tanpa sengaja. */
export function DeleteButton({ onConfirm }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(t);
  }, [armed]);

  if (armed) {
    return (
      <button
        type="button"
        onClick={onConfirm}
        className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300 hover:bg-red-500/25"
      >
        Yakin hapus?
      </button>
    );
  }
  return (
    <IconButton label="Hapus" onClick={() => setArmed(true)} className="hover:!text-red-300">
      <Trash2 size={16} />
    </IconButton>
  );
}

export function ImageInput({ label, value = '', onChange, folder, hint, shape = 'aspect-[4/3]' }) {
  const notify = useToast();
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadImage(file, folder));
      notify('Gambar berhasil diunggah. Jangan lupa klik Simpan.');
    } catch (err) {
      console.error(err);
      notify(
        /row-level|permission/i.test(err?.message || '')
          ? 'Akun ini tidak punya izin mengunggah gambar.'
          : 'Gagal mengunggah gambar. Coba file lain atau ukuran lebih kecil.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      <div className="flex items-start gap-4">
        <div className={`${shape} w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-bg`}>
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <ImagePlus size={22} />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-sm" disabled={busy} onClick={() => inputRef.current?.click()}>
              {busy ? <LoaderCircle size={16} className="animate-spin" /> : <ImagePlus size={16} />}
              {busy ? 'Mengunggah…' : value ? 'Ganti gambar' : 'Unggah gambar'}
            </button>
            {value && (
              <button type="button" className="btn-sm hover:!border-red-300 hover:!text-red-300" onClick={() => onChange('')}>
                Hapus
              </button>
            )}
          </div>
          <input ref={inputRef} type="file" accept="image/*" hidden onChange={pick} />
          <Input
            placeholder="atau tempel alamat gambar (https://…)"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label}, alamat gambar`}
          />
          {hint && <p className="text-[13px] text-muted/80">{hint}</p>}
        </div>
      </div>
    </div>
  );
}

/**
 * Daftar yang bisa ditambah, dihapus, dan diurutkan. Tiap baris bisa dibuka untuk diedit.
 * summary(item) = teks yang tampil saat baris tertutup.
 */
export function ListEditor({ items, onChange, makeItem, addLabel, summary, renderItem, empty }) {
  const [openId, setOpenId] = useState(null);

  const update = (id, patch) => onChange(items.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const remove = (id) => onChange(items.filter((it) => it.id !== id));
  const move = (index, dir) => {
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[index], next[j]] = [next[j], next[index]];
    onChange(next);
  };
  const add = () => {
    const item = makeItem();
    onChange([...items, item]);
    setOpenId(item.id);
  };

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <p className="rounded-2xl border border-dashed border-line p-6 text-center text-muted">{empty || 'Belum ada isi.'}</p>
      )}

      {items.map((item, index) => {
        const open = openId === item.id;
        return (
          <div key={item.id} className="rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-1 p-2 pl-4">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                aria-expanded={open}
                className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left"
              >
                <ChevronDown size={16} className={`shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
                <span className="truncate text-ink">{summary(item) || 'Tanpa judul'}</span>
              </button>
              <IconButton label="Pindah ke atas" disabled={index === 0} onClick={() => move(index, -1)}>
                <ArrowUp size={16} />
              </IconButton>
              <IconButton label="Pindah ke bawah" disabled={index === items.length - 1} onClick={() => move(index, 1)}>
                <ArrowDown size={16} />
              </IconButton>
              <DeleteButton onConfirm={() => remove(item.id)} />
            </div>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 border-t border-line p-4 sm:p-5">
                    {renderItem(item, (patch) => update(item.id, patch))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      <button
        type="button"
        onClick={add}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-lineStrong py-4 text-ink/80 transition-colors hover:border-accent hover:text-accent"
      >
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  );
}

/** Judul dan deskripsi singkat tiap section. */
export function SectionTitleFields({ value, onChange, withDesc = true, titleLabel = 'Judul section' }) {
  return (
    <Panel title="Judul section">
      <Field label={titleLabel}>
        <Input value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} />
      </Field>
      {withDesc && (
        <Field label="Keterangan singkat (boleh dikosongkan)">
          <Textarea rows={2} value={value.desc || ''} onChange={(e) => onChange({ ...value, desc: e.target.value })} />
        </Field>
      )}
    </Panel>
  );
}
