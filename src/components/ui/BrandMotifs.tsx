export function WheatMotif({ className = "h-48 w-24 text-pac-yellow/35" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 260"
      fill="currentColor"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M58 250 C60 180 62 100 60 16" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="44" cy="48" rx="10" ry="20" transform="rotate(-28 44 48)" />
      <ellipse cx="76" cy="48" rx="10" ry="20" transform="rotate(28 76 48)" />
      <ellipse cx="40" cy="84" rx="11" ry="22" transform="rotate(-32 40 84)" />
      <ellipse cx="80" cy="84" rx="11" ry="22" transform="rotate(32 80 84)" />
      <ellipse cx="38" cy="124" rx="11" ry="23" transform="rotate(-34 38 124)" />
      <ellipse cx="82" cy="124" rx="11" ry="23" transform="rotate(34 82 124)" />
      <ellipse cx="40" cy="166" rx="11" ry="22" transform="rotate(-32 40 166)" />
      <ellipse cx="80" cy="166" rx="11" ry="22" transform="rotate(32 80 166)" />
      <ellipse cx="46" cy="206" rx="9" ry="18" transform="rotate(-26 46 206)" />
      <ellipse cx="74" cy="206" rx="9" ry="18" transform="rotate(26 74 206)" />
      <ellipse cx="60" cy="20" rx="8" ry="16" />
    </svg>
  );
}

export function SubtleCrossMotif({ className = "h-36 w-28 text-pac-navy/8" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 140"
      fill="currentColor"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect x="42" y="6" width="16" height="128" rx="3" />
      <rect x="14" y="34" width="72" height="16" rx="3" />
    </svg>
  );
}

export function BrandWave({ className = "h-20 w-full" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 95 C260 20 560 125 900 58 C1040 30 1130 35 1200 52 L1200 120 L0 120 Z"
        fill="#243B91"
      />
      <path
        d="M0 78 C290 6 580 108 920 38 C1050 12 1135 20 1200 34"
        stroke="#F4D900"
        strokeWidth="12"
        fill="none"
      />
      <path
        d="M120 96 C410 38 690 118 1040 52 C1110 39 1160 40 1200 46"
        stroke="#168FCB"
        strokeWidth="5"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
