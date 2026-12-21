import type { ReactNode } from 'react';
import type { Recipe } from '../types';
import { useI18nStore } from '../stores/i18nStore';
import { formatQty, kcal } from '../lib/recipes';
import Sheet from './Sheet';

interface Props {
  recipe: Recipe;
  /** Portionsfaktor (z. B. aus dem Tagesplan), Standard 1 */
  factor?: number;
  servingsLabel?: string;
  onClose: () => void;
  actions?: ReactNode;
}

export default function RecipeSheet({ recipe, factor = 1, servingsLabel, onClose, actions }: Props) {
  const t = useI18nStore((s) => s.t);
  const macros = [
    { label: 'kcal', value: kcal(recipe.calories * factor) },
    { label: t('macro.protein'), value: `${Math.round(recipe.protein * factor)} g` },
    { label: t('macro.carbs'), value: `${Math.round(recipe.carbs * factor)} g` },
    { label: t('macro.fat'), value: `${Math.round(recipe.fat * factor)} g` },
  ];
  const steps = (recipe.instructions || '')
    .split('\n')
    .map((s) => s.replace(/^\s*\d+[.)]\s*/, '').trim())
    .filter(Boolean);

  return (
    <Sheet title={recipe.name} onClose={onClose} footer={actions}>
      <div className="space-y-6">
        <p className="text-sm text-gray-500">
          {t(`category.${recipe.category}`)}
          {servingsLabel ? ` · ${servingsLabel}` : ''}
        </p>
        {recipe.description && <p className="text-[15px] leading-relaxed text-gray-700">{recipe.description}</p>}

        <dl className="grid grid-cols-4 gap-2">
          {macros.map((m) => (
            <div key={m.label} className="bg-gray-100 rounded-xl px-2 py-2.5 text-center">
              <dt className="text-xs text-gray-500">{m.label}</dt>
              <dd className="text-[15px] font-semibold mt-0.5">{m.value}</dd>
            </div>
          ))}
        </dl>

        {recipe.ingredients?.length > 0 && (
          <section>
            <h3 className="section-title">{t('recipe.ingredients')}</h3>
            <ul>
              {recipe.ingredients.map((ing, i) => (
                <li key={ing.id ?? i} className="flex justify-between gap-4 py-2.5 border-b border-gray-200 text-[15px]">
                  <span>{ing.name}</span>
                  <span className="text-gray-500 whitespace-nowrap">
                    {formatQty(ing.quantity * factor)} {ing.unit}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {steps.length > 0 && (
          <section>
            <h3 className="section-title">{t('recipe.steps')}</h3>
            <ol className="space-y-3">
              {steps.map((s, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-basil-100 text-basil-600 text-sm font-semibold shrink-0">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </Sheet>
  );
}
