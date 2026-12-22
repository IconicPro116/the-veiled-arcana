/**
 * Ornamental card back — original vector artwork.
 * Deep burgundy field, tarnished brass double frame, engraved celestial
 * medallion. Reads at 40px and at 400px, single-colour safe if needed.
 */
export default function CardBack({ className = "", glow = false }: { className?: string; glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 470"
      className={className}
      role="img"
      aria-label="Ornamental tarot card back"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="cb-field" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b1119" />
          <stop offset="48%" stopColor="#421a27" />
          <stop offset="100%" stopColor="#1b0b11" />
        </linearGradient>
        <linearGradient id="cb-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6d2a4" />
          <stop offset="50%" stopColor="#b69a5d" />
          <stop offset="100%" stopColor="#78633d" />
        </linearGradient>
        <pattern id="cb-hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#b69a5d" strokeWidth="0.6" opacity="0.35" />
        </pattern>
        <g id="cb-corner">
          <path d="M0 46 L0 8 Q0 0 8 0 L46 0" fill="none" stroke="url(#cb-metal)" strokeWidth="2.2" />
          <path d="M8 34 L8 14 Q8 8 14 8 L34 8" fill="none" stroke="#b69a5d" strokeWidth="0.9" opacity="0.75" />
          <path d="M2 22 Q18 22 22 6" fill="none" stroke="#b69a5d" strokeWidth="0.8" opacity="0.6" />
          <circle cx="14" cy="14" r="2.6" fill="#e6d2a4" opacity="0.85" />
        </g>
      </defs>

      <rect width="300" height="470" rx="12" fill="url(#cb-field)" />
      <rect width="300" height="470" rx="12" fill="url(#cb-hatch)" opacity="0.5" />
      <rect
        x="7"
        y="7"
        width="286"
        height="456"
        rx="8"
        fill="none"
        stroke="url(#cb-metal)"
        strokeWidth="2.6"
      />
      <rect x="16" y="16" width="268" height="438" rx="5" fill="none" stroke="#b69a5d" strokeWidth="0.8" opacity="0.7" />

      <use href="#cb-corner" x="16" y="16" />
      <use href="#cb-corner" x="284" y="16" transform="scale(-1,1) translate(-300,0)" />
      <use href="#cb-corner" x="16" y="454" transform="scale(1,-1) translate(0,-470)" />
      <use href="#cb-corner" x="284" y="454" transform="scale(-1,-1) translate(-300,-470)" />

      {/* central medallion */}
      <g transform="translate(150 235)">
        <circle r="96" fill="none" stroke="#b69a5d" strokeWidth="1.1" opacity="0.9" />
        <circle r="84" fill="none" stroke="#b69a5d" strokeWidth="0.6" strokeDasharray="3 7" />
        <circle r="66" fill="none" stroke="url(#cb-metal)" strokeWidth="2" />
        <path d="M0 -66 L57 33 L-57 33 Z" fill="none" stroke="#b69a5d" strokeWidth="1" opacity="0.85" />
        <path d="M0 66 L57 -33 L-57 -33 Z" fill="none" stroke="#b69a5d" strokeWidth="1" opacity="0.55" />
        <circle r="30" fill="#1b0b11" stroke="url(#cb-metal)" strokeWidth="1.6" />
        <path
          d="M-6 -20 a20 20 0 1 0 12 35 a15 15 0 1 1 -12 -35 Z"
          fill="url(#cb-metal)"
          opacity="0.92"
        />
        <circle cx="12" cy="-14" r="2.4" fill="#e6d2a4" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <g key={i} transform={`rotate(${(i * 360) / 12})`}>
              <line x1="0" y1="-96" x2="0" y2="-106" stroke="#b69a5d" strokeWidth="1.4" />
              <circle cx="0" cy="-114" r={i % 3 === 0 ? 3.4 : 1.8} fill="#b69a5d" />
            </g>
          );
        })}
      </g>

      {/* upper / lower engraving */}
      <g stroke="#b69a5d" fill="none" strokeWidth="0.9" opacity="0.75">
        <path d="M96 78 Q150 56 204 78" />
        <path d="M104 88 Q150 70 196 88" opacity="0.6" />
        <path d="M96 392 Q150 414 204 392" />
        <path d="M104 382 Q150 400 196 382" opacity="0.6" />
        <circle cx="150" cy="66" r="5" />
        <circle cx="150" cy="404" r="5" />
      </g>

      {glow && (
        <rect
          x="7"
          y="7"
          width="286"
          height="456"
          rx="8"
          fill="none"
          stroke="#f0d9a4"
          strokeWidth="3"
          opacity="0.55"
        />
      )}
    </svg>
  );
}
