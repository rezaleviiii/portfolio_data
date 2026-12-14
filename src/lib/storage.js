// Satu-satunya tempat yang "bicara" dengan database.
// - Bila Supabase sudah dikonfigurasi (.env terisi): data disimpan di Supabase.
// - Bila belum: mode lokal, data hanya disimpan di browser ini (untuk mencoba-coba).

import { isSupabaseConfigured, supabase } from './supabase.js';
import { blobToDataUrl, resizeImage } from './images.js';

const TABLE = 'site_content';
const ROW_ID = 1;
const BUCKET = 'portfolio';

const KEY_LOCAL_CONTENT = 'ds-local-content';
const KEY_LOCAL_MESSAGES = 'ds-local-messages';
const KEY_LOCAL_PASSWORD = 'ds-local-password';
const KEY_LOCAL_SESSION = 'ds-local-session';
const KEY_CACHE = 'ds-content-cache';
const KEY_LAST_MESSAGE = 'ds-last-message';

export const LOCAL_DEFAULT_PASSWORD = 'admin123';

const readJson = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeJson = (key, value) => localStorage.setItem(key, JSON.stringify(value));

/* ---------- Konten situs ---------- */

/** Cache dipakai agar pengunjung langsung melihat konten terakhir tanpa menunggu jaringan. */
export const readCache = () => (isSupabaseConfigured ? readJson(KEY_CACHE) : readJson(KEY_LOCAL_CONTENT));
export const writeCache = (content) => {
  try {
    writeJson(KEY_CACHE, content);
  } catch {
    /* abaikan: cache hanyalah pelengkap */
  }
};

export async function loadContent() {
  if (!isSupabaseConfigured) return readJson(KEY_LOCAL_CONTENT);
  const { data, error } = await supabase.from(TABLE).select('data').eq('id', ROW_ID).maybeSingle();
  if (error) throw error;
  const content = data?.data;
  return content && Object.keys(content).length ? content : null;
}

export async function saveContent(content) {
  if (!isSupabaseConfigured) {
    writeJson(KEY_LOCAL_CONTENT, content);
    return;
  }
  const { error } = await supabase
    .from(TABLE)
    .upsert({ id: ROW_ID, data: content, updated_at: new Date().toISOString() });
  if (error) throw error;
}

/* ---------- Upload gambar ---------- */

export async function uploadImage(file, folder = 'umum') {
  const blob = await resizeImage(file);
  if (!isSupabaseConfigured) return blobToDataUrl(blob);

  const ext = blob.type === 'image/webp' ? 'webp' : (file.name.split('.').pop() || 'jpg').toLowerCase();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: blob.type || file.type, cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/* ---------- Pesan dari formulir kontak ---------- */

export function canSendMessageNow(cooldownMs = 30000) {
  const last = Number(localStorage.getItem(KEY_LAST_MESSAGE) || 0);
  return Date.now() - last > cooldownMs;
}

export async function submitMessage({ name, email, message }) {
  if (!isSupabaseConfigured) {
    const list = readJson(KEY_LOCAL_MESSAGES, []);
    list.unshift({
      id: crypto.randomUUID(),
      name,
      email,
      message,
      is_read: false,
      created_at: new Date().toISOString(),
    });
    writeJson(KEY_LOCAL_MESSAGES, list);
  } else {
    const { error } = await supabase.from('messages').insert({ name, email, message });
    if (error) throw error;
  }
  localStorage.setItem(KEY_LAST_MESSAGE, String(Date.now()));
}

export async function fetchMessages() {
  if (!isSupabaseConfigured) return readJson(KEY_LOCAL_MESSAGES, []);
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw error;
  return data;
}

export async function setMessageRead(id, isRead) {
  if (!isSupabaseConfigured) {
    writeJson(
      KEY_LOCAL_MESSAGES,
      readJson(KEY_LOCAL_MESSAGES, []).map((m) => (m.id === id ? { ...m, is_read: isRead } : m))
    );
    return;
  }
  const { error } = await supabase.from('messages').update({ is_read: isRead }).eq('id', id);
  if (error) throw error;
}

export async function deleteMessage(id) {
  if (!isSupabaseConfigured) {
    writeJson(
      KEY_LOCAL_MESSAGES,
      readJson(KEY_LOCAL_MESSAGES, []).filter((m) => m.id !== id)
    );
    return;
  }
  const { error } = await supabase.from('messages').delete().eq('id', id);
  if (error) throw error;
}

/* ---------- Login mode lokal (hanya dipakai bila Supabase belum dikonfigurasi) ---------- */

export const localAuth = {
  hasSession: () => sessionStorage.getItem(KEY_LOCAL_SESSION) === '1',
  login: (password) => {
    const expected = localStorage.getItem(KEY_LOCAL_PASSWORD) || LOCAL_DEFAULT_PASSWORD;
    if (password !== expected) return false;
    sessionStorage.setItem(KEY_LOCAL_SESSION, '1');
    return true;
  },
  logout: () => sessionStorage.removeItem(KEY_LOCAL_SESSION),
  setPassword: (password) => localStorage.setItem(KEY_LOCAL_PASSWORD, password),
};
