// Abstract geometric / circuit-style decorative illustrations.
// Monochrome teal + slate accents only, matching the dark minimalist theme.

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className="absolute -right-10 top-10 h-[420px] w-[420px] opacity-[0.25] pointer-events-none hidden lg:block"
    >
      <circle cx="200" cy="200" r="160" stroke="#2dd4af" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="200" cy="200" r="120" stroke="#94a3b8" strokeOpacity="0.15" strokeWidth="1" />
      <circle cx="200" cy="200" r="80" stroke="#2dd4af" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 6" />

      <circle cx="200" cy="40" r="4" fill="#5eead4" />
      <circle cx="360" cy="200" r="3" fill="#94a3b8" />
      <circle cx="80" cy="320" r="3" fill="#5eead4" />
      <circle cx="320" cy="320" r="2.5" fill="#94a3b8" />
      <circle cx="40" cy="160" r="2.5" fill="#5eead4" />

      <path d="M200 40 L200 80" stroke="#2dd4af" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M360 200 L320 200" stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M80 320 L120 280" stroke="#2dd4af" strokeOpacity="0.3" strokeWidth="1" />

      <rect x="170" y="10" width="20" height="20" stroke="#2dd4af" strokeOpacity="0.3" strokeWidth="1.2" transform="rotate(45 180 20)" />
      <rect x="310" y="190" width="14" height="14" stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1.2" transform="rotate(20 317 197)" />

      <path
        d="M70 300 L85 292 L100 300 L100 316 L85 324 L70 316 Z"
        stroke="#2dd4af"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
    </svg>
  );
}

export function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      className="absolute -left-16 -top-10 h-72 w-72 opacity-[0.15] pointer-events-none hidden md:block"
    >
      <path d="M60 90 L150 50 L240 90 L240 190 L150 230 L60 190 Z" stroke="#2dd4af" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M60 90 L150 130 L240 90" stroke="#2dd4af" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M150 130 L150 230" stroke="#2dd4af" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="150" cy="130" r="3" fill="#5eead4" />
      <circle cx="60" cy="90" r="2" fill="#94a3b8" />
      <circle cx="240" cy="90" r="2" fill="#94a3b8" />
    </svg>
  );
}

export function SkillsIllustration() {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className="absolute -right-6 -top-16 h-56 w-56 opacity-[0.18] pointer-events-none hidden md:block"
    >
      <path d="M20 60 H100 V20" stroke="#94a3b8" strokeOpacity="0.4" strokeWidth="1" />
      <path d="M140 20 V80 H220" stroke="#2dd4af" strokeOpacity="0.4" strokeWidth="1" />
      <path d="M20 160 H60 V220" stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1" />
      <circle cx="20" cy="60" r="3" fill="#94a3b8" />
      <circle cx="100" cy="20" r="3" fill="#94a3b8" />
      <circle cx="140" cy="20" r="3" fill="#5eead4" />
      <circle cx="220" cy="80" r="3" fill="#5eead4" />
      <circle cx="60" cy="220" r="3" fill="#94a3b8" />
      <rect x="92" y="92" width="16" height="16" stroke="#2dd4af" strokeOpacity="0.3" strokeWidth="1" transform="rotate(15 100 100)" />
    </svg>
  );
}

export function ProjectsIllustration() {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      className="absolute -right-10 bottom-0 h-48 w-72 opacity-[0.15] pointer-events-none hidden lg:block"
    >
      <path d="M10 150 L70 90 L130 130 L190 50 L270 110" stroke="#2dd4af" strokeOpacity="0.35" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="70" cy="90" r="3" fill="#5eead4" />
      <circle cx="190" cy="50" r="3" fill="#94a3b8" />
      <circle cx="270" cy="110" r="3" fill="#5eead4" />
      <rect x="0" y="0" width="14" height="14" stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="1" transform="rotate(45 7 7)" />
    </svg>
  );
}

export function ContactIllustration() {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      className="absolute inset-x-0 -top-10 h-40 w-full opacity-[0.12] pointer-events-none"
    >
      <path d="M0 150 C100 50, 300 50, 400 150" stroke="#2dd4af" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M0 170 C120 90, 280 90, 400 170" stroke="#94a3b8" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="200" cy="60" r="3" fill="#5eead4" />
      <circle cx="80" cy="110" r="2" fill="#94a3b8" />
      <circle cx="320" cy="110" r="2" fill="#94a3b8" />
    </svg>
  );
}
