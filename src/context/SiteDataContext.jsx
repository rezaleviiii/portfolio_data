import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase.js';
import { loadContent, saveContent, readCache, writeCache, localAuth } from '../lib/storage.js';
import { withDefaults } from '../lib/content.js';

const SiteDataContext = createContext(null);

function friendlyError(err) {
  const msg = String(err?.message || err || '');
  if (err?.code === '42501' || /row-level security|permission denied/i.test(msg)) {
    return 'Akun ini tidak punya izin menyimpan. Pastikan kamu masuk dengan email admin yang sama seperti di file schema.sql.';
  }
  if (/quota|exceeded/i.test(msg)) {
    return 'Penyimpanan browser penuh. Gunakan gambar yang lebih kecil, atau hubungkan Supabase.';
  }
  if (/failed to fetch|network/i.test(msg)) {
    return 'Tidak ada koneksi internet. Coba lagi beberapa saat.';
  }
  return 'Gagal menyimpan. Coba lagi, dan cek console browser bila masih gagal.';
}

export function SiteDataProvider({ children }) {
  const mode = isSupabaseConfigured ? 'supabase' : 'local';

  // Tampilkan konten terakhir dari cache seketika, lalu segarkan di latar belakang.
  const initial = useMemo(() => readCache(), []);
  const [data, setData] = useState(() => withDefaults(initial));
  const [status, setStatus] = useState(initial || mode === 'local' ? 'ready' : 'loading');

  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(mode === 'local');

  /* Muat konten dari database */
  useEffect(() => {
    if (mode === 'local') return;
    let alive = true;
    const timeout = new Promise((resolve) => setTimeout(() => resolve('timeout'), 3000));
    Promise.race([loadContent(), timeout])
      .then((remote) => {
        if (!alive) return;
        if (remote && remote !== 'timeout') {
          setData(withDefaults(remote));
          writeCache(remote);
        }
      })
      .catch((err) => console.warn('[Konten] Gagal memuat dari Supabase:', err))
      .finally(() => alive && setStatus('ready'));
    return () => {
      alive = false;
    };
  }, [mode]);

  /* Status login admin */
  useEffect(() => {
    if (mode === 'local') {
      setSession(localAuth.hasSession() ? { local: true } : null);
      return;
    }
    supabase.auth.getSession().then(({ data: res }) => {
      setSession(res.session);
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => sub.subscription.unsubscribe();
  }, [mode]);

  const login = useCallback(
    async (email, password) => {
      if (mode === 'local') {
        if (!localAuth.login(password)) return { ok: false, error: 'Password salah.' };
        setSession({ local: true });
        return { ok: true };
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { ok: false, error: 'Email atau password salah.' };
      return { ok: true };
    },
    [mode]
  );

  const logout = useCallback(async () => {
    if (mode === 'local') {
      localAuth.logout();
      setSession(null);
    } else {
      await supabase.auth.signOut();
    }
  }, [mode]);

  const changePassword = useCallback(
    async (password) => {
      if (mode === 'local') {
        localAuth.setPassword(password);
        return { ok: true };
      }
      const { error } = await supabase.auth.updateUser({ password });
      return error ? { ok: false, error: error.message } : { ok: true };
    },
    [mode]
  );

  const save = useCallback(
    async (next) => {
      try {
        await saveContent(next);
        const merged = withDefaults(next);
        setData(merged);
        if (mode === 'supabase') writeCache(next);
        return { ok: true };
      } catch (err) {
        console.error('[Konten] Gagal menyimpan:', err);
        return { ok: false, error: friendlyError(err) };
      }
    },
    [mode]
  );

  const value = useMemo(
    () => ({
      data,
      status,
      mode,
      isAdmin: authReady && Boolean(session),
      authReady,
      email: session?.user?.email || '',
      login,
      logout,
      changePassword,
      save,
    }),
    [data, status, mode, authReady, session, login, logout, changePassword, save]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData harus dipakai di dalam <SiteDataProvider>');
  return ctx;
}
