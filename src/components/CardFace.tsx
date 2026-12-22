/**
 * Original tarot face artwork — three cards drawn as vectors so they stay
 * crisp at any size and share one engraved, parchment-and-brass language.
 */
export type FaceKey = "key" | "flame" | "path";

export const FACES: Record<
  FaceKey,
  { numeral: string; title: string; prompt: string; line: string }
> = {
  key: {
    numeral: "XVII",
    title: "The Hollow Key",
    prompt: "What are you holding onto?",
    line: "Some doors open only once you notice you are still carrying the key.",
  },
  flame: {
    numeral: "IX",
    title: "The Attended Flame",
    prompt: "What deserves your attention?",
    line: "A thing does not need to be loud to be the centre of the room.",
  },
  path: {
    numeral: "0",
    title: "The Unlit Path",
    prompt: "What possibility have you overlooked?",
    line: "The road you have not taken is still a road.",
  },
};

export default function CardFace({ face, className = "" }: { face: FaceKey; className?: string }) {
  const meta = FACES[face];
  return (
    <svg
      viewBox="0 0 300 470"
      className={className}
      role="img"
      aria-label={`${meta.title} — ${meta.prompt}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`f-${face}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e4d7bb" />
          <stop offset="55%" stopColor="#d7c9aa" />
          <stop offset="100%" stopColor="#b9a988" />
        </linearGradient>
        <linearGradient id={`f-${face}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8d7444" />
          <stop offset="100%" stopColor="#5d4a2a" />
        </linearGradient>
        <radialGradient id={`f-${face}-glow`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#e9c987" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#421a27" stopOpacity="0" />
        </radialGradient>
        <pattern id={`f-${face}-grain`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.5" fill="#78633d" opacity="0.35" />
          <circle cx="4" cy="3.5" r="0.4" fill="#421a27" opacity="0.25" />
        </pattern>
      </defs>

      <rect width="300" height="470" rx="10" fill={`url(#f-${face}-paper)`} />
      <rect width="300" height="470" rx="10" fill={`url(#f-${face}-grain)`} />
      <rect width="300" height="470" rx="10" fill={`url(#f-${face}-glow)`} />
      <rect x="10" y="10" width="280" height="450" rx="6" fill="none" stroke={`url(#f-${face}-metal)`} strokeWidth="2.4" />
      <rect x="17" y="17" width="266" height="436" rx="4" fill="none" stroke="#78633d" strokeWidth="0.7" opacity="0.7" />

      {/* numerals */}
      <text
        x="150"
        y="46"
        textAnchor="middle"
        fontFamily="Cinzel, serif"
        fontSize="15"
        letterSpacing="6"
        fill="#5d4a2a"
      >
        {meta.numeral}
      </text>

      {/* ── artwork ─────────────────────────────────────────────── */}
      <g stroke="#4a3a1e" fill="none" strokeWidth="1.4">
        {face === "key" && (
          <g>
            <circle cx="150" cy="200" r="86" strokeWidth="1" opacity="0.5" />
            <circle cx="150" cy="200" r="64" fill="#2b1119" stroke="#5d4a2a" strokeWidth="2" />
            <path
              d="M150 148 a52 52 0 1 0 30 94 a40 40 0 1 1 -30 -94 Z"
              fill="#e4d7bb"
              stroke="none"
            />
            <g transform="translate(150 300) rotate(45)">
              <circle cx="0" cy="-46" r="22" fill="none" strokeWidth="3" />
              <circle cx="0" cy="-46" r="9" fill="#2b1119" strokeWidth="2" />
              <path d="M0 -24 L0 56" strokeWidth="4" />
              <path d="M0 30 L18 30 M0 44 L24 44" strokeWidth="4" />
            </g>
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={150 + Math.cos(a) * 96}
                  y1={200 + Math.sin(a) * 96}
                  x2={150 + Math.cos(a) * 108}
                  y2={200 + Math.sin(a) * 108}
                  strokeWidth="2"
                />
              );
            })}
          </g>
        )}

        {face === "flame" && (
          <g>
            <path d="M96 356 L204 356 L192 300 L108 300 Z" fill="#c9b98d" stroke="#4a3a1e" />
            <path d="M104 300 L196 300 L186 268 L114 268 Z" fill="#b9a988" />
            <path
              d="M150 96 C188 150 196 186 178 218 C170 232 158 240 150 240 C142 240 130 232 122 218 C104 186 112 150 150 96 Z"
              fill="#421a27"
              stroke="#5d4a2a"
              strokeWidth="2"
            />
            <path
              d="M150 138 C168 168 172 190 162 208 C157 217 153 221 150 221 C147 221 143 217 138 208 C128 190 132 168 150 138 Z"
              fill="#f7e7bd"
              stroke="none"
            />
            <path d="M150 254 L150 268" strokeWidth="2" />
            <circle cx="150" cy="200" r="104" strokeWidth="0.8" strokeDasharray="3 7" />
            <path d="M60 372 Q150 344 240 372" strokeWidth="1" opacity="0.6" />
          </g>
        )}

        {face === "path" && (
          <g>
            <circle cx="150" cy="176" r="72" fill="#2b1119" stroke="#5d4a2a" strokeWidth="2" />
            <path d="M150 118 L150 234 M92 176 L208 176" stroke="#e4d7bb" strokeWidth="1.6" />
            <path
              d="M150 128 a48 48 0 1 0 27 87 a37 37 0 1 1 -27 -87 Z"
              fill="#d7c9aa"
              stroke="none"
            />
            <path d="M78 300 L150 402 L222 300" strokeWidth="2" />
            <path d="M104 300 L150 366 L196 300" strokeWidth="1" opacity="0.7" />
            <path d="M60 402 L240 402" strokeWidth="1.4" />
            <path d="M46 424 L254 424" strokeWidth="0.9" opacity="0.6" />
            {Array.from({ length: 7 }).map((_, i) => (
              <circle key={i} cx={64 + i * 29} cy={330 - ((i * 37) % 46)} r="2" fill="#5d4a2a" stroke="none" />
            ))}
          </g>
        )}
      </g>

      {/* title plate */}
      <rect x="17" y="392" width="266" height="61" fill="#2b1119" opacity="0.92" />
      <line x1="34" y1="406" x2="266" y2="406" stroke="#b69a5d" strokeWidth="0.8" />
      <text
        x="150"
        y="431"
        textAnchor="middle"
        fontFamily="Cinzel, serif"
        fontSize="15"
        letterSpacing="3.5"
        fill="#e8d6a8"
      >
        {meta.title.toUpperCase()}
      </text>
    </svg>
  );
}
