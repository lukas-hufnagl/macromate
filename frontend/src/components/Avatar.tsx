import clsx from 'clsx';

const TONES = [
  'bg-basil-600 text-white',
  'bg-tile-sage text-tile-ink-sage',
  'bg-tile-clay text-tile-ink-clay',
  'bg-tile-butter text-tile-ink-butter',
  'bg-tile-sky text-tile-ink-sky',
];

export default function Avatar({ name, size = 36, tone }: { name?: string; size?: number; tone?: number }) {
  const letter = (name || '?').trim().charAt(0).toUpperCase();
  const idx = tone ?? 0;
  return (
    <span
      aria-hidden="true"
      className={clsx('inline-flex items-center justify-center rounded-full font-semibold shrink-0', TONES[idx % TONES.length])}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
    >
      {letter}
    </span>
  );
}
