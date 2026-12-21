/** Eigene Navigations-Icons (Linienstil passend zum Kräutergarten-Look). */
type P = { size?: number; strokeWidth?: number };

const base = (size: number, strokeWidth: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export function TodayIcon({ size = 22, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(size, strokeWidth)}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

export function WeekIcon({ size = 22, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(size, strokeWidth)}>
      <rect x="4" y="5" width="16" height="15" rx="2.5" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  );
}

export function ShopIcon({ size = 22, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(size, strokeWidth)}>
      <path d="M5 8h14l-1 12H6L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function RecipesIcon({ size = 22, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(size, strokeWidth)}>
      <path d="M6 4h9a4 4 0 0 1 4 4v12H10a4 4 0 0 1-4-4V4z" />
      <path d="M10 9h5" />
    </svg>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1F4D3A" />
      <circle cx="32" cy="32" r="17" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="32" cy="32" r="7" fill="#E8613C" />
    </svg>
  );
}
