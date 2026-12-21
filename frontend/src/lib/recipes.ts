import type { MealPlanEntry, Recipe } from '../types';

/** Farbiges Kachel-Paar je Kategorie (statt Fotos/Emojis). */
export const CATEGORY_TILE: Record<string, { bg: string; ink: string }> = {
  vegan: { bg: 'bg-tile-sage', ink: 'text-tile-ink-sage' },
  vegetarisch: { bg: 'bg-tile-butter', ink: 'text-tile-ink-butter' },
  fleisch: { bg: 'bg-tile-clay', ink: 'text-tile-ink-clay' },
  fisch: { bg: 'bg-tile-sky', ink: 'text-tile-ink-sky' },
};

export function tileFor(category: string) {
  return CATEGORY_TILE[category] ?? CATEGORY_TILE.vegan;
}

/** Reihenfolge der Mahlzeiten über den Tag. */
export const SLOT_ORDER = ['frühstück', 'mittagessen', 'snack', 'abendessen'];

export function sortEntries(entries: MealPlanEntry[]): MealPlanEntry[] {
  return [...entries].sort((a, b) => SLOT_ORDER.indexOf(a.meal_slot) - SLOT_ORDER.indexOf(b.meal_slot));
}

/** Welche Mahlzeit ist „jetzt dran“? */
export function currentSlot(hour: number): string {
  if (hour < 10) return 'frühstück';
  if (hour < 14) return 'mittagessen';
  return 'abendessen';
}

/** Zutatenmenge für eine geplante Portion umrechnen. */
export function scaleFactor(entry: MealPlanEntry): number {
  return entry.servings / (entry.recipe.servings || 1);
}

export function formatQty(q: number): string {
  if (Number.isInteger(q)) return String(q);
  return (Math.round(q * 10) / 10).toLocaleString('de-AT');
}

export function kcal(n: number): string {
  return Math.round(n).toLocaleString('de-AT');
}

export function recipeInitial(r: Pick<Recipe, 'name'>): string {
  return (r.name || '?').trim().charAt(0).toUpperCase();
}
