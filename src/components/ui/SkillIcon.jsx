import React, { useState } from 'react';

/**
 * Logo skill: memakai gambar unggahan (url) bila ada,
 * bila tidak memakai simpleicons.org, bila gagal tampil singkatan nama.
 */
export function SkillIcon({ slug, name, url }) {
  const [failed, setFailed] = useState(false);
  const src = url || (slug ? `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/F4EFE6` : '');

  if (!src || failed) {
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
      src={src}
      alt=""
      width="18"
      height="18"
      loading="lazy"
      className="h-[18px] w-[18px] object-contain"
      onError={() => setFailed(true)}
    />
  );
}