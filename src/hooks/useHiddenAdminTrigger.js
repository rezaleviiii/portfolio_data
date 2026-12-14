import { useCallback, useEffect, useRef } from 'react';

const WORD = 'admin';

/**
 * Akses admin tanpa tombol yang terlihat pengunjung.
 * Ketik kata "admin" di keyboard (di luar kolom isian) untuk membuka halaman login.
 */
export function useAdminKeyword(onTrigger) {
  const buffer = useRef('');
  const timer = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;

      buffer.current = (buffer.current + e.key.toLowerCase()).slice(-WORD.length);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        buffer.current = '';
      }, 1500);

      if (buffer.current === WORD) {
        buffer.current = '';
        onTrigger();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer.current);
    };
  }, [onTrigger]);
}

/** Untuk HP: ketuk sebuah teks 5 kali dalam 2 detik. Kembalikan fungsi yang dipanggil tiap ketukan. */
export function useTapCounter(onComplete, times = 5, windowMs = 2000) {
  const count = useRef(0);
  const timer = useRef(null);

  return useCallback(() => {
    count.current += 1;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      count.current = 0;
    }, windowMs);
    if (count.current >= times) {
      count.current = 0;
      onComplete();
    }
  }, [onComplete, times, windowMs]);
}
