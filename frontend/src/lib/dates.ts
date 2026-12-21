/**
 * Datums-Helfer. Arbeitet bewusst mit lokaler Zeit:
 * toISOString() liefert UTC und springt in Europa kurz nach Mitternacht
 * auf den falschen Tag.
 */

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromISODate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

/** Montag der Woche, in der d liegt. */
export function startOfWeek(d: Date): Date {
  const r = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (r.getDay() + 6) % 7; // Mo = 0
  r.setDate(r.getDate() - day);
  return r;
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function localeTag(locale: string): string {
  return locale === 'en' ? 'en-GB' : 'de-AT';
}

export function formatLongDate(d: Date, locale: string): string {
  return d.toLocaleDateString(localeTag(locale), { weekday: 'long', day: 'numeric', month: 'long' });
}

export function formatRange(start: Date, end: Date, locale: string): string {
  const tag = localeTag(locale);
  const sameMonth = start.getMonth() === end.getMonth();
  const a = start.toLocaleDateString(tag, sameMonth ? { day: 'numeric' } : { day: 'numeric', month: 'long' });
  const b = end.toLocaleDateString(tag, { day: 'numeric', month: 'long' });
  return locale === 'en' ? `${a} – ${b}` : `${a}${sameMonth ? '.' : ''} – ${b}`;
}

export function weekdayShort(d: Date, locale: string): string {
  return d.toLocaleDateString(localeTag(locale), { weekday: 'short' }).replace('.', '').slice(0, 2).toUpperCase();
}
