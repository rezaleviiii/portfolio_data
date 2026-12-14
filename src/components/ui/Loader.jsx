import React from 'react';

export function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg" role="status" aria-label="Memuat">
      <span className="h-3 w-3 animate-ping rounded-full bg-accent" />
    </div>
  );
}
