import React from 'react';
import { Check, Mail } from 'lucide-react';
import { deleteMessage, setMessageRead } from '../../../lib/storage.js';
import { DeleteButton, IconButton } from '../fields.jsx';
import { useToast } from '../toast.jsx';

const fmt = (iso) =>
  new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export function MessagesEditor({ messages, setMessages, loading }) {
  const notify = useToast();

  const toggleRead = async (m) => {
    try {
      await setMessageRead(m.id, !m.is_read);
      setMessages((list) => list.map((x) => (x.id === m.id ? { ...x, is_read: !m.is_read } : x)));
    } catch {
      notify('Gagal memperbarui pesan.', 'error');
    }
  };

  const remove = async (m) => {
    try {
      await deleteMessage(m.id);
      setMessages((list) => list.filter((x) => x.id !== m.id));
      notify('Pesan dihapus.');
    } catch {
      notify('Gagal menghapus pesan.', 'error');
    }
  };

  if (loading) return <p className="text-muted">Memuat pesan…</p>;

  if (!messages || messages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center">
        <Mail className="mx-auto text-muted" size={28} />
        <p className="font-display mt-4 text-xl text-ink">Belum ada pesan masuk</p>
        <p className="mt-1 text-muted">Pesan dari formulir kontak di website akan muncul di sini.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {messages.map((m) => (
        <li key={m.id} className={`rounded-2xl border p-5 ${m.is_read ? 'border-line bg-surface' : 'border-accent/40 bg-surface'}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-ink">
                {!m.is_read && <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-label="Belum dibaca" />}
                <span className="truncate font-medium">{m.name}</span>
              </p>
              <a href={`mailto:${m.email}`} className="text-sm text-accent underline-offset-4 hover:underline">
                {m.email}
              </a>
              <span className="text-sm text-muted">, {fmt(m.created_at)}</span>
            </div>
            <div className="flex shrink-0 items-center">
              <IconButton label={m.is_read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'} onClick={() => toggleRead(m)}>
                <Check size={16} />
              </IconButton>
              <DeleteButton onConfirm={() => remove(m)} />
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line text-ink/80">{m.message}</p>
        </li>
      ))}
    </ul>
  );
}

