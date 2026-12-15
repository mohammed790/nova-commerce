import type { Product } from '../types';

interface ProductArtworkProps {
  artwork: Product['artwork'];
  accentFrom: string;
  accentTo: string;
  className?: string;
}

export function ProductArtwork({ artwork, accentFrom, accentTo, className = 'w-full h-48' }: ProductArtworkProps) {
  const gradId = `grad-${artwork}`;
  const glowId = `glow-${artwork}`;

  return (
    <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="40" y1="20" x2="280" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accentFrom} />
          <stop offset="100%" stopColor={accentTo} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentFrom} stopOpacity="0.28" />
          <stop offset="100%" stopColor={accentTo} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="200" rx="16" fill="#0B1221" />
      <circle cx="160" cy="100" r="88" fill={`url(#${glowId})`} />

      {artwork === 'headphones' && (
        <g>
          <path d="M98 112V94C98 59.758 125.758 32 160 32C194.242 32 222 59.758 222 94V112" stroke={`url(#${gradId})`} strokeWidth="10" strokeLinecap="round" />
          <rect x="82" y="102" width="32" height="58" rx="14" fill="#1E293B" stroke={accentFrom} strokeWidth="2.5" />
          <rect x="206" y="102" width="32" height="58" rx="14" fill="#1E293B" stroke={accentTo} strokeWidth="2.5" />
          <rect x="92" y="114" width="12" height="34" rx="6" fill={accentFrom} fillOpacity="0.45" />
          <rect x="216" y="114" width="12" height="34" rx="6" fill={accentTo} fillOpacity="0.45" />
        </g>
      )}

      {artwork === 'keyboard' && (
        <g>
          <rect x="46" y="64" width="228" height="84" rx="14" fill="#111C33" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => {
              if (row === 3 && col >= 2 && col <= 6) {
                return col === 2 ? (
                  <rect key="space" x={62 + col * 22} y={78 + row * 16} width="104" height="11" rx="3" fill={`url(#${gradId})`} fillOpacity="0.85" />
                ) : null;
              }
              return (
                <rect
                  key={`${row}-${col}`}
                  x={62 + col * 22}
                  y={78 + row * 16}
                  width="17"
                  height="11"
                  rx="3"
                  fill={row === 0 && col === 0 ? accentFrom : '#1E293B'}
                  stroke="#334155"
                  strokeWidth="1"
                />
              );
            })
          )}
        </g>
      )}

      {artwork === 'display' && (
        <g>
          <rect x="64" y="34" width="192" height="112" rx="10" fill="#0F172A" stroke={`url(#${gradId})`} strokeWidth="3" />
          <rect x="74" y="44" width="172" height="92" rx="5" fill="#111C33" />
          <rect x="86" y="58" width="66" height="12" rx="4" fill={accentFrom} fillOpacity="0.7" />
          <rect x="86" y="78" width="110" height="8" rx="4" fill="#334155" />
          <rect x="86" y="94" width="84" height="8" rx="4" fill="#334155" />
          <circle cx="216" cy="90" r="18" stroke={accentTo} strokeWidth="4" strokeDasharray="78 30" />
          <rect x="148" y="146" width="24" height="22" fill="#334155" />
          <rect x="122" y="166" width="76" height="7" rx="3.5" fill="#475569" />
        </g>
      )}

      {artwork === 'mouse' && (
        <g>
          <rect x="124" y="34" width="72" height="132" rx="36" fill="#111C33" stroke={`url(#${gradId})`} strokeWidth="3" />
          <line x1="160" y1="36" x2="160" y2="90" stroke="#334155" strokeWidth="2" />
          <rect x="155" y="52" width="10" height="24" rx="5" fill={accentFrom} />
          <path d="M138 134C144 142 176 142 182 134" stroke={accentTo} strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.75" />
        </g>
      )}

      {artwork === 'mic' && (
        <g>
          <rect x="136" y="34" width="48" height="82" rx="24" fill="#1E293B" stroke={`url(#${gradId})`} strokeWidth="3" />
          <line x1="146" y1="54" x2="174" y2="54" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <line x1="144" y1="66" x2="176" y2="66" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <line x1="146" y1="78" x2="174" y2="78" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <circle cx="160" cy="96" r="4" fill={accentFrom} />
          <path d="M122 88V96C122 117 139 134 160 134C181 134 198 117 198 96V88" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="160" y1="134" x2="160" y2="162" stroke="#64748B" strokeWidth="4" />
          <rect x="130" y="162" width="60" height="7" rx="3.5" fill={`url(#${gradId})`} />
        </g>
      )}

      {artwork === 'dock' && (
        <g>
          <rect x="58" y="76" width="204" height="54" rx="14" fill="#111C33" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <circle cx="82" cy="103" r="5" fill={accentFrom} />
          <rect x="102" y="96" width="24" height="14" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="136" y="96" width="24" height="14" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="170" y="98" width="16" height="10" rx="5" fill={accentFrom} fillOpacity="0.65" />
          <rect x="196" y="98" width="16" height="10" rx="5" fill={accentTo} fillOpacity="0.65" />
          <rect x="222" y="96" width="24" height="14" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
        </g>
      )}

      {artwork === 'lamp' && (
        <g>
          <path d="M116 164L142 62L218 46" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="182" y="38" width="62" height="14" rx="7" transform="rotate(-12 182 38)" fill={`url(#${gradId})`} />
          <path d="M188 54L244 42L262 146H164L188 54Z" fill={accentFrom} fillOpacity="0.14" />
          <rect x="92" y="162" width="66" height="9" rx="4.5" fill="#334155" stroke={accentFrom} strokeWidth="1.5" />
        </g>
      )}

      {artwork === 'ssd' && (
        <g>
          <rect x="106" y="38" width="108" height="126" rx="18" fill="#111C33" stroke={`url(#${gradId})`} strokeWidth="3" />
          <line x1="126" y1="64" x2="194" y2="64" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <line x1="126" y1="80" x2="194" y2="80" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <line x1="126" y1="96" x2="194" y2="96" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <rect x="128" y="122" width="46" height="18" rx="5" fill={accentFrom} fillOpacity="0.22" stroke={accentFrom} strokeWidth="1.5" />
          <circle cx="188" cy="131" r="4.5" fill={accentTo} />
        </g>
      )}
    </svg>
  );
}
