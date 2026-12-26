import React from 'react';

export const AigameriaOrbLogo: React.FC<{ reducedMotion?: boolean }> = ({
  reducedMotion = false,
}) => (
  <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
    <div
      className="absolute inset-0 rounded-full opacity-75 blur-[6px]"
      style={{
        background:
          'radial-gradient(circle, rgba(96,165,250,0.85) 0%, rgba(139,92,246,0.45) 55%, transparent 75%)',
      }}
    />
    <svg viewBox="0 0 44 44" className="relative w-9 h-9 overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="orbCoreGrad" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#e0f7ff" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <circle cx="22" cy="22" r="8.5" fill="url(#orbCoreGrad)" />
      <g className={reducedMotion ? '' : 'animate-portal-spin'} style={{ transformOrigin: '22px 22px' }}>
        <ellipse
          cx="22"
          cy="22"
          rx="18"
          ry="6.5"
          transform="rotate(-24 22 22)"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="1.35"
          strokeOpacity="0.88"
        />
        <ellipse
          cx="22"
          cy="22"
          rx="17"
          ry="6"
          transform="rotate(28 22 22)"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1.15"
          strokeOpacity="0.72"
        />
      </g>
    </svg>
  </div>
);

export const AvatarOrbitalRing: React.FC<{
  initials: string;
  authenticated: boolean;
  reducedMotion?: boolean;
}> = ({ initials, authenticated, reducedMotion = false }) => (
  <div className="relative w-11 h-11 flex items-center justify-center">
    <svg
      viewBox="0 0 48 48"
      className={`absolute inset-0 w-full h-full ${
        reducedMotion ? '' : 'animate-orbital-reverse'
      }`}
      aria-hidden="true"
    >
      {/* Subtle track */}
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="2"
      />
      {/* Cyan primary arc */}
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="44 88"
        strokeDashoffset="4"
      />
      {/* Emerald status arc */}
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke={authenticated ? '#34d399' : '#2dd4bf'}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="28 104"
        strokeDashoffset="-46"
      />
      {/* Amber/Violet accent arc */}
      <circle
        cx="24"
        cy="24"
        r="17.5"
        fill="none"
        stroke="rgba(125,211,252,0.5)"
        strokeWidth="1.1"
        strokeDasharray="24 22"
      />
      <circle cx="39" cy="36" r="2.2" fill={authenticated ? '#34d399' : '#f59e0b'} />
    </svg>

    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center border text-xs font-hud-display font-bold tracking-wider ${
        authenticated
          ? 'bg-cyan-950/85 border-cyan-300/70 text-cyan-100'
          : 'bg-[#09121e]/90 border-cyan-300/45 text-white'
      }`}
    >
      {initials}
    </div>
  </div>
);

/**
 * Chamfered Sci-Fi HUD SVG Frame Overlay (non-distorting outer rim + subtle top glow).
 * Matches the angled bezel frames seen across all cards in the reference GIF.
 */
export const ChamferedHudFrameSvg: React.FC<{
  strokeColor?: string;
  glowColor?: string;
  locked?: boolean;
}> = ({
  strokeColor = 'rgba(130, 224, 255, 0.42)',
  glowColor = 'rgba(56, 189, 248, 0.25)',
  locked = false,
}) => (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-0 w-full h-full z-20"
    aria-hidden="true"
  >
    <polygon
      points="4,0.6 96,0.6 99.4,8 99.4,92 96,99.4 4,99.4 0.6,92 0.6,8"
      fill="none"
      stroke={locked ? 'rgba(148, 163, 184, 0.34)' : strokeColor}
      strokeWidth="1.35"
      vectorEffect="non-scaling-stroke"
    />
    {/* Subtle bright specular accent along top bezel */}
    <line
      x1="14"
      y1="0.8"
      x2="86"
      y2="0.8"
      stroke={locked ? 'rgba(203, 213, 225, 0.22)' : glowColor}
      strokeWidth="2.2"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export const GamepadTicketEmblem: React.FC = () => (
  <svg viewBox="0 0 92 46" className="w-[74px] h-[38px] sm:w-[86px] sm:h-[42px] shrink-0" aria-hidden="true">
    <defs>
      <filter id="cyanSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#38bdf8" floodOpacity="0.65" />
      </filter>
    </defs>
    {/* Glowing futuristic gamepad */}
    <g filter="url(#cyanSoftGlow)">
      <path
        d="M16 14C19.5 11.5 34.5 11.5 38 14C42.5 17.5 46 28.5 42.5 34C39.8 38.2 34.5 34 31.8 30.2H22.2C19.5 34 14.2 38.2 11.5 34C8 28.5 11.5 17.5 16 14Z"
        fill="rgba(56, 189, 248, 0.22)"
        stroke="#7dd3fc"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* D-pad */}
      <path d="M18 19V25M15 22H21" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
      {/* Action dots */}
      <circle cx="34" cy="19.5" r="1.5" fill="#e0f2fe" />
      <circle cx="37.5" cy="22.5" r="1.5" fill="#7dd3fc" />
      <circle cx="34" cy="25.5" r="1.5" fill="#7dd3fc" />
      <circle cx="30.5" cy="22.5" r="1.5" fill="#e0f2fe" />
    </g>
    {/* Ticket beside gamepad */}
    <g transform="translate(50 7) rotate(18 16 16)" filter="url(#cyanSoftGlow)">
      <path
        d="M4 6H28V12.5C26 12.5 25 14 25 15.5C25 17 26 18.5 28 18.5V25H4V18.5C6 18.5 7 17 7 15.5C7 14 6 12.5 4 12.5V6Z"
        fill="rgba(56, 189, 248, 0.16)"
        stroke="#7dd3fc"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <line x1="12" y1="8.5" x2="12" y2="22.5" stroke="#bae6fd" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
      <line x1="16" y1="13" x2="23" y2="13" stroke="#e0f2fe" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="16" y1="17.5" x2="21.5" y2="17.5" stroke="#7dd3fc" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </svg>
);

export const ArenaSwordsShieldEmblem: React.FC<{
  reducedMotion?: boolean;
  locked?: boolean;
}> = ({ reducedMotion = false, locked = false }) => (
  <div className="relative w-14 h-12 sm:w-16 sm:h-14 flex items-center justify-center shrink-0">
    {/* GIF Entrance Clash Plasma Burst */}
    {!reducedMotion && !locked && (
      <div
        aria-hidden="true"
        className="animate-arena-clash pointer-events-none absolute -inset-3 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(192,132,252,0.85) 36%, rgba(56,189,248,0.45) 62%, transparent 78%)',
          filter: 'blur(3px)',
        }}
      />
    )}

    <svg viewBox="0 0 64 56" className="relative w-full h-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="55%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      {/* Shield Crest */}
      <path
        d="M32 7L51 14V28C51 39.5 42.5 47.5 32 51C21.5 47.5 13 39.5 13 28V14L32 7Z"
        fill="rgba(30, 27, 75, 0.72)"
        stroke={locked ? 'rgba(148,163,184,0.6)' : '#a78bfa'}
        strokeWidth="2"
      />
      {/* Left-to-right Sword */}
      <path
        d="M11 43L18 36M14 33L21 40M19 37L49 8L53 6L51 10L22 39"
        fill="none"
        stroke="url(#bladeGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right-to-left Sword */}
      <path
        d="M53 43L46 36M50 33L43 40M45 37L15 8L11 6L13 10L42 39"
        fill="none"
        stroke="url(#bladeGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const SocialSquadEmblem: React.FC = () => (
  <svg viewBox="0 0 84 44" className="w-[62px] h-[34px] shrink-0" aria-hidden="true">
    {/* Network arcs */}
    <path
      d="M21 15C28 7 56 7 63 15"
      fill="none"
      stroke="#7dd3fc"
      strokeWidth="1.4"
      strokeDasharray="3 2"
      opacity="0.7"
    />
    {/* Left member */}
    <circle cx="21" cy="20" r="5" fill="rgba(56,189,248,0.22)" stroke="#bae6fd" strokeWidth="1.7" />
    <path d="M12 34C13 28.5 29 28.5 30 34" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" strokeWidth="1.7" strokeLinecap="round" />
    {/* Right member */}
    <circle cx="63" cy="20" r="5" fill="rgba(56,189,248,0.22)" stroke="#bae6fd" strokeWidth="1.7" />
    <path d="M54 34C55 28.5 71 28.5 72 34" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" strokeWidth="1.7" strokeLinecap="round" />
    {/* Center leader with headset */}
    <circle cx="42" cy="18" r="6.5" fill="rgba(56,189,248,0.28)" stroke="#e0f2fe" strokeWidth="2" />
    <path d="M34.5 18A7.5 7.5 0 0 1 49.5 18" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M30 36C31.5 29 52.5 29 54 36" fill="rgba(56,189,248,0.25)" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SearchReticleEmblem: React.FC = () => (
  <svg viewBox="0 0 88 76" className="w-[68px] h-[58px] sm:w-[78px] sm:h-[66px] shrink-0" aria-hidden="true">
    {/* Outer blueprint target corner brackets */}
    <path
      d="M14 16V8H24M64 8H74V16M74 56V64H64M24 64H14V56"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="1.6"
      strokeOpacity="0.82"
    />
    {/* Crosshair axes */}
    <line x1="42" y1="12" x2="42" y2="58" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.38" strokeDasharray="3 3" />
    <line x1="18" y1="34" x2="68" y2="34" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.38" strokeDasharray="3 3" />
    {/* Magnifying glass */}
    <circle
      cx="42"
      cy="34"
      r="16"
      fill="rgba(56, 189, 248, 0.1)"
      stroke="#7dd3fc"
      strokeWidth="2.4"
    />
    <circle cx="42" cy="34" r="10.5" fill="none" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.6" />
    <line x1="54" y1="45" x2="70" y2="61" stroke="#bae6fd" strokeWidth="3.8" strokeLinecap="round" />
  </svg>
);

export const ReactorBrainHeadsetEmblem: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
    {/* Headset arc & earcups */}
    <path
      d="M11 26V22C11 14.8 16.8 9 24 9C31.2 9 37 14.8 37 22V26"
      fill="none"
      stroke="#e0f2fe"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <rect x="8.5" y="21" width="4.5" height="10.5" rx="2.2" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
    <rect x="35" y="21" width="4.5" height="10.5" rx="2.2" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
    {/* Mic boom */}
    <path d="M37 31C36 36.5 31.5 38.5 27 38.5" fill="none" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
    {/* Brain contour + Play icon */}
    <path
      d="M17.5 18.5C17.5 15.5 20.5 13.5 24 14C27.5 13.5 30.5 15.5 30.5 18.5C32 20 31.5 23 29.5 24.2"
      fill="none"
      stroke="#7dd3fc"
      strokeWidth="1.4"
      strokeOpacity="0.8"
    />
    <polygon points="21,21 30,26 21,31" fill="#e0f2fe" />
  </svg>
);

export const ChevronCluster: React.FC<{
  direction: 'left' | 'right';
  count?: 2 | 3;
  size?: 'sm' | 'md';
  reducedMotion?: boolean;
}> = ({ direction, count = 2, size = 'sm', reducedMotion = false }) => {
  const animClass = reducedMotion
    ? ''
    : direction === 'left'
      ? 'animate-chevron-left'
      : 'animate-chevron-right';
  const dim = size === 'md' ? 'w-12 h-7 sm:w-14 sm:h-8' : 'w-8 h-5';
  const indices = count === 3 ? [0, 1, 2] : [0, 1];

  return (
    <svg
      viewBox={count === 3 ? '0 0 54 28' : '0 0 36 24'}
      className={`${dim} ${animClass} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`chevGrad-${direction}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e0f7ff" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {indices.map((i) => {
        const offsetX = i * 14 + 3;
        const opacity = direction === 'left' ? 1 - i * 0.22 : 0.56 + i * 0.22;
        const pts =
          direction === 'left'
            ? `${offsetX + 11},3 ${offsetX + 3},12 ${offsetX + 11},21 ${offsetX + 15},21 ${offsetX + 7},12 ${offsetX + 15},3`
            : `${offsetX + 3},3 ${offsetX + 11},12 ${offsetX + 3},21 ${offsetX + 7},21 ${offsetX + 15},12 ${offsetX + 7},3`;
        return (
          <polygon
            key={i}
            points={pts}
            fill={`url(#chevGrad-${direction})`}
            opacity={opacity}
            stroke="#bae6fd"
            strokeWidth="0.6"
          />
        );
      })}
    </svg>
  );
};

