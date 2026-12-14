import React, { useState } from 'react';

/**
 * Logo teknologi dari simpleicons.org, diwarnai krem agar serasi dengan tema.
 * Bila logo tidak ditemukan, tampil singkatan nama sebagai gantinya.
 */
export function SkillIcon({ slug, name }) {
  const [failed, setFailed] = useState(false);

  if (!slug || failed) {
    return (
      <span
        aria-hidden="true"
        className="flex h-[18px] min-w-[18px] items-center justify-center rounded bg-surface2 px-1 font-mono text-[9px] font-medium text-muted"
      >
        {name.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${encodeURIComponent(slug)}/F4EFE6`}
      alt=""
      width="18"
      height="18"
      loading="lazy"
      className="h-[18px] w-[18px] object-contain"
      onError={() => setFailed(true)}
    />
  );
}
