import React, { useState } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { navigate } from '../../lib/nav.js';
import { Field, Input } from './fields.jsx';

export function AdminLogin() {
  const { login, mode } = useSiteData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await login(email, password);
    setBusy(false);
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="rounded-[28px] border border-line bg-surface p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-bg">
            <Lock size={18} />
          </span>
          <h1 className="font-display mt-5 text-3xl text-ink">Masuk admin</h1>
          <p className="mt-1.5 text-[15px] text-muted">Kelola isi website portofolio kamu dari sini.</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            {mode === 'supabase' && (
              <Field label="Email">
                <Input type="email" required autoFocus autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
            )}
            <Field label="Password">
              <Input
                type="password"
                required
                autoFocus={mode === 'local'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            {error && (
              <p role="alert" className="text-sm text-red-300">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
              {busy ? 'Memeriksa…' : 'Masuk'}
            </button>
          </form>

        </div>

        <button
          onClick={() => navigate('/')}
          className="mx-auto mt-6 flex items-center gap-2 text-[15px] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} /> Kembali ke website
        </button>
      </div>
    </div>
  );
}
