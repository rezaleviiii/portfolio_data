export const uid = () => Math.random().toString(36).slice(2, 10);

export const clone = (v) => JSON.parse(JSON.stringify(v));

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Gabungkan data tersimpan dengan data bawaan; array selalu diambil dari data tersimpan. */
export function deepMerge(base, over) {
  if (!isPlainObject(base) || !isPlainObject(over)) return over === undefined ? base : over;
  const out = { ...base };
  for (const key of Object.keys(over)) {
    out[key] =
      isPlainObject(base[key]) && isPlainObject(over[key]) ? deepMerge(base[key], over[key]) : over[key];
  }
  return out;
}

export function initials(name = '') {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'DS'
  );
}

export const paragraphs = (text = '') =>
  String(text)
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

/** Hanya izinkan http(s), mailto, dan tel. Menolak javascript: dan sejenisnya. */
export function safeUrl(value = '') {
  const v = String(value).trim();
  if (!v) return '';
  if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return '';
  return `https://${v}`;
}

export function whatsappUrl(value = '') {
  const v = String(value).trim();
  if (!v) return '';
  if (/^https?:/i.test(v)) return v;
  const digits = v.replace(/\D/g, '');
  if (!digits) return '';
  const intl = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}`;
}

export function instagramUrl(value = '') {
  const v = String(value).trim();
  if (!v) return '';
  if (/^https?:|instagram\.com/i.test(v)) return safeUrl(v);
  return `https://instagram.com/${v.replace(/^@/, '')}`;
}

export const unique = (arr) => Array.from(new Set(arr));
