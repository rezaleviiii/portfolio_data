import React from 'react';

/** Memilih jenis ilustrasi dari judul dan kategori proyek, supaya cocok dengan topiknya. */
export function artKind(project = {}, index = 0) {
  const title = (project.title || '').toLowerCase();
  const all = `${title} ${(project.category || '').toLowerCase()}`;
  if (/forecast|arima|time series|deret waktu/.test(title)) return 'line';
  if (/deep learning|cnn|neural|transfer learning|vgg|efficientnet|citra|image/.test(all)) return 'network';
  if (/regresi|regression|prediksi/.test(all)) return 'scatter';
  return ['bars', 'line', 'scatter'][index % 3];
}

const GRID = [1, 2, 3, 4, 5];
const NETWORK_PATHS = [
  [1, 2, 3, 0],
  [2, 0, 4, 1],
  [0, 3, 1, 0],
];

function Network({ variant = 0 }) {
  const layers = [3, 5, 5, 2];
  const xs = [52, 126, 200, 274];
  const yOf = (count, i) => (count === 1 ? 100 : 34 + (i * 132) / (count - 1));
  const path = NETWORK_PATHS[variant % NETWORK_PATHS.length]; // jalur yang disorot emas
  const nodes = layers.map((count, l) => Array.from({ length: count }, (_, i) => ({ x: xs[l], y: yOf(count, i) })));

  return (
    <>
      {nodes.slice(0, -1).flatMap((layer, l) =>
        layer.flatMap((a, i) =>
          nodes[l + 1].map((b, j) => (
            <line key={`${l}-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#F4EFE6" strokeOpacity="0.09" />
          ))
        )
      )}
      {path.slice(0, -1).map((idx, l) => {
        const a = nodes[l][idx];
        const b = nodes[l + 1][path[l + 1]];
        return <line key={`p${l}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#C9A24B" strokeWidth="2.5" strokeLinecap="round" />;
      })}
      {nodes.flatMap((layer, l) =>
        layer.map((n, i) => {
          const hot = path[l] === i;
          return (
            <circle
              key={`n${l}-${i}`}
              cx={n.x}
              cy={n.y}
              r={hot ? 6.5 : 5}
              fill={hot ? '#C9A24B' : '#222226'}
              stroke={hot ? '#C9A24B' : '#F4EFE6'}
              strokeOpacity={hot ? 1 : 0.4}
              strokeWidth="1.5"
            />
          );
        })
      )}
    </>
  );
}

/** Ilustrasi pengganti bila proyek belum punya gambar. */
export function ProjectArt({ kind = 'bars', variant = 0, className = 'aspect-[16/10]' }) {
  const bars = [58, 92, 74, 120, 102, 146, 130];
  const line = [150, 128, 138, 104, 112, 76, 88, 52, 60, 34];
  const dots = [
    [40, 150], [66, 132], [82, 140], [104, 112], [128, 120], [150, 96],
    [172, 104], [196, 72], [218, 84], [244, 52], [268, 60], [96, 126], [186, 92], [230, 70],
  ];

  return (
    <svg viewBox="0 0 320 200" className={`block w-full bg-surface ${className}`} role="img" aria-label="Ilustrasi proyek" preserveAspectRatio="xMidYMid slice">
      {kind !== 'network' && (
        <>
          {GRID.map((i) => (
            <line key={i} x1="0" x2="320" y1={i * 32} y2={i * 32} stroke="#F4EFE6" strokeOpacity="0.06" />
          ))}
          <line x1="0" x2="320" y1="176" y2="176" stroke="#F4EFE6" strokeOpacity="0.25" />
        </>
      )}

      {kind === 'bars' &&
        bars.map((h, i) => (
          <rect key={i} x={34 + i * 38} y={176 - h} width="24" height={h} rx="4" fill={i === 5 ? '#C9A24B' : '#F4EFE6'} fillOpacity={i === 5 ? 0.9 : 0.16} />
        ))}

      {kind === 'line' && (
        <>
          <polygon points={`34,176 ${line.map((y, i) => `${34 + i * 28.5},${y}`).join(' ')} 290,176`} fill="#C9A24B" fillOpacity="0.1" />
          <polyline points={line.map((y, i) => `${34 + i * 28.5},${y}`).join(' ')} fill="none" stroke="#C9A24B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {kind === 'scatter' && (
        <>
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#F4EFE6" fillOpacity="0.75" />
          ))}
          <line x1="30" y1="160" x2="290" y2="44" stroke="#C9A24B" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {kind === 'network' && <Network variant={variant} />}
    </svg>
  );
}
