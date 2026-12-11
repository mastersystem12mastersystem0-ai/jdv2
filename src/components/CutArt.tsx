const FAT = "#f1e3cd";
const BONE = "#e9ddc2";

/** Stylized top-view illustrations of each cut, coherent butcher-chart style. */
export default function CutArt({ kind, uid, className = "" }: { kind: string; uid: string; className?: string }) {
  const g = `meat-${uid}`;
  const meat = `url(#${g})`;

  const marbling = (
    <g stroke={FAT} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.88">
      <path d="M78 70 q10 -8 20 -2 q8 5 16 -2" />
      <path d="M85 88 q12 6 24 -1" />
      <path d="M108 60 q8 4 14 -1" />
      <path d="M70 82 q6 4 12 1" />
      <path d="M122 92 q8 3 14 -2" />
    </g>
  );

  const ribeyeCore = (
    <>
      <path d="M30 75 C30 42 68 28 104 30 C148 33 172 52 170 82 C168 112 130 124 94 122 C56 120 30 106 30 75 Z" fill={meat} />
      <path d="M32 66 C46 38 94 26 136 34 C150 37 160 44 166 54 C150 40 118 34 92 36 C64 38 44 48 36 68 Z" fill={FAT} opacity="0.95" />
      <path d="M52 60 Q92 44 140 52" stroke={FAT} strokeWidth="4.5" fill="none" opacity="0.8" strokeLinecap="round" />
      <ellipse cx="105" cy="82" rx="36" ry="24" fill="#000" opacity="0.1" />
      {marbling}
    </>
  );

  let body: React.ReactNode;
  switch (kind) {
    case "tomahawk":
      body = (
        <>
          <rect x="4" y="70" width="80" height="16" rx="8" fill={BONE} transform="rotate(-4 44 78)" />
          <circle cx="11" cy="81" r="9.5" fill={BONE} />
          <g transform="translate(34 5) scale(0.88)">{ribeyeCore}</g>
        </>
      );
      break;
    case "strip":
      body = (
        <>
          <rect x="38" y="44" width="124" height="66" rx="20" fill={meat} />
          <path d="M40 60 Q42 46 60 45 L150 45 Q160 46 161 56 L44 62 Z" fill={FAT} opacity="0.92" />
          <g stroke={FAT} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" fill="none">
            <path d="M62 70 q6 14 -2 28M92 66 q8 16 0 34M124 66 q6 14 -2 30M146 68 q4 12 -2 24" />
          </g>
        </>
      );
      break;
    case "tbone":
      body = (
        <>
          <path d="M42 50 Q100 36 158 50 Q168 78 158 106 Q100 120 42 106 Q32 78 42 50 Z" fill={meat} />
          <rect x="60" y="46" width="80" height="10" rx="5" fill={BONE} />
          <rect x="94" y="46" width="11" height="66" rx="5.5" fill={BONE} />
          <g stroke={FAT} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" fill="none">
            <path d="M62 72 q8 10 2 24M126 70 q8 12 0 26M140 66 q6 10 2 20" />
          </g>
        </>
      );
      break;
    case "filet":
      body = (
        <>
          <ellipse cx="100" cy="82" rx="42" ry="36" fill={meat} />
          <ellipse cx="100" cy="76" rx="34" ry="27" fill="#fff" opacity="0.07" />
          <path d="M60 82 a40 34 0 0 1 80 0" fill="none" stroke={FAT} strokeWidth="4" opacity="0.55" />
          <path d="M84 74 q10 -6 22 -1" stroke={FAT} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
        </>
      );
      break;
    case "picanha":
      body = (
        <>
          <path d="M38 106 L162 106 L152 56 Q100 34 52 60 Z" fill={meat} />
          <path d="M52 60 Q100 34 152 56 L149 44 Q100 24 55 48 Z" fill={FAT} />
          <g stroke={FAT} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" fill="none">
            <path d="M70 78 q14 -8 28 -2M96 94 q14 4 28 -2M118 70 q10 4 18 0" />
          </g>
        </>
      );
      break;
    case "arrachera":
    case "vacio":
      body = (
        <>
          <path
            d={kind === "arrachera" ? "M22 88 Q60 60 102 66 Q148 72 176 58 L180 84 Q142 100 100 92 Q62 86 26 104 Z" : "M28 98 Q66 48 168 58 L174 92 Q92 118 32 110 Z"}
            fill={meat}
          />
          <g stroke={FAT} strokeWidth="1.9" strokeLinecap="round" opacity="0.6" fill="none">
            <path d="M40 86 Q90 70 160 70M42 94 Q95 80 164 80M50 101 Q100 90 158 88" />
          </g>
        </>
      );
      break;
    case "shortrib":
      body = (
        <>
          <rect x="42" y="46" width="116" height="62" rx="12" fill={meat} />
          {[70, 100, 130].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="77" rx="10" ry="12" fill={BONE} />
              <ellipse cx={cx} cy="77" rx="4" ry="5" fill="#c9807a" />
            </g>
          ))}
          <path d="M46 52 h108" stroke={FAT} strokeWidth="5" opacity="0.8" strokeLinecap="round" />
        </>
      );
      break;
    case "chuck":
      body = (
        <>
          <path d="M36 78 C36 46 72 34 108 38 C148 42 168 58 166 84 C164 110 128 120 92 116 C58 112 36 104 36 78 Z" fill={meat} />
          <path d="M46 66 Q100 88 158 72" stroke={FAT} strokeWidth="5" fill="none" opacity="0.85" strokeLinecap="round" />
          {marbling}
        </>
      );
      break;
    case "brisket":
      body = (
        <>
          <path d="M28 62 Q30 48 48 48 L156 48 Q172 48 172 64 L170 96 Q168 110 150 110 L46 110 Q30 110 28 94 Z" fill={meat} />
          <path d="M30 62 Q30 50 48 50 L156 50 Q170 50 170 62 L168 70 L32 72 Z" fill={FAT} opacity="0.92" />
          <g stroke={FAT} strokeWidth="2" strokeLinecap="round" opacity="0.6" fill="none">
            <path d="M48 84 q30 8 60 2M60 98 q40 6 80 -2" />
          </g>
        </>
      );
      break;
    case "shank":
      body = (
        <>
          <circle cx="100" cy="78" r="42" fill={meat} />
          <circle cx="100" cy="78" r="15" fill={BONE} />
          <circle cx="100" cy="78" r="6.5" fill="#c9807a" />
          <path d="M64 62 a40 40 0 0 1 34 -24" stroke={FAT} strokeWidth="3.5" fill="none" opacity="0.6" strokeLinecap="round" />
        </>
      );
      break;
    case "grind":
      body = (
        <>
          <path d="M38 104 Q40 66 72 62 Q82 44 104 50 Q130 42 142 62 Q166 66 162 104 Z" fill={meat} />
          <g stroke="#8f2b2b" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85">
            <path d="M56 96 q8 -10 2 -20M78 98 q10 -12 2 -26M102 98 q8 -12 0 -28M126 98 q10 -10 2 -24M146 98 q6 -8 2 -18" />
          </g>
          <g fill={FAT} opacity="0.85">
            <circle cx="66" cy="78" r="2.2" /><circle cx="92" cy="66" r="2.2" /><circle cx="118" cy="74" r="2.2" /><circle cx="138" cy="86" r="2.2" /><circle cx="82" cy="88" r="2.2" />
          </g>
        </>
      );
      break;
    case "pulpa":
      body = (
        <>
          <ellipse cx="100" cy="80" rx="66" ry="29" fill={meat} />
          <g stroke={FAT} strokeWidth="2" strokeLinecap="round" opacity="0.6" fill="none">
            <path d="M46 74 q54 -12 108 0M50 88 q50 10 100 0" />
          </g>
          <path d="M36 76 a64 27 0 0 1 40 -23" stroke={FAT} strokeWidth="3.5" fill="none" opacity="0.65" strokeLinecap="round" />
        </>
      );
      break;
    case "chorizo":
      body = (
        <g transform="rotate(-12 100 78)">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={34 + i * 46} y="64" width="42" height="28" rx="14" fill="#9e3038" />
              <rect x={34 + i * 46} y="64" width="42" height="28" rx="14" fill="#fff" opacity="0.06" />
              {i < 2 && <path d={`M${76 + i * 46} 78 h4`} stroke={BONE} strokeWidth="4" strokeLinecap="round" />}
              <g fill={FAT} opacity="0.8">
                <circle cx={48 + i * 46} cy="74" r="1.8" /><circle cx={60 + i * 46} cy="84" r="1.8" /><circle cx={66 + i * 46} cy="72" r="1.8" />
              </g>
            </g>
          ))}
        </g>
      );
      break;
    default: // ribeye
      body = ribeyeCore;
  }

  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c04a4a" />
          <stop offset="55%" stopColor="#a83232" />
          <stop offset="100%" stopColor="#8f2626" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="132" rx="66" ry="8" fill="#000" opacity="0.35" />
      {body}
    </svg>
  );
}
