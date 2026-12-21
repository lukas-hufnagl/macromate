/**
 * Geteilter Tagesplan – öffentlich, ohne Login.
 */

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { MealPlan, MealPlanEntry } from '../types';
import { mealPlanAPI } from '../services/api';
import { useI18nStore } from '../stores/i18nStore';
import { Logo } from '../components/ui/NavIcons';
import RecipeSheet from '../components/RecipeSheet';
import { fromISODate, formatLongDate } from '../lib/dates';
import { formatQty, kcal, scaleFactor, sortEntries } from '../lib/recipes';
import { fmt } from '../lib/format';

export default function SharedPlanPage() {
  const { shareToken } = useParams<{ shareToken: string }>();
  const t = useI18nStore((s) => s.t);
  const locale = useI18nStore((s) => s.locale);
  const [plan, setPlan] = useState<MealPlan | null>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading');
  const [open, setOpen] = useState<MealPlanEntry | null>(null);

  useEffect(() => {
    if (!shareToken) return;
    mealPlanAPI
      .getShared(shareToken)
      .then((p) => {
        setPlan(p);
        setState('ok');
      })
      .catch(() => setState('error'));
  }, [shareToken]);

  return (
    <div className="min-h-screen bg-sage">
      <div className="max-w-xl mx-auto px-5 py-6">
        <header className="flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo size={30} />
            <span className="font-display text-xl font-bold tracking-tight">MacroMate</span>
          </Link>
          <Link to="/register" className="btn-primary min-h-[44px] rounded-full px-4 text-sm">
            {t('landing.cta')}
          </Link>
        </header>

        {state === 'loading' && <div className="skeleton h-72" aria-busy="true" />}

        {state === 'error' && (
          <section className="card p-6 text-center">
            <h1 className="font-display text-2xl font-semibold">{t('shared.notFound')}</h1>
            <p className="text-[15px] text-gray-500 mt-2">{t('shared.notFoundText')}</p>
          </section>
        )}

        {state === 'ok' && plan && (
          <>
            <p className="eyebrow mb-1">{t('shared.eyebrow')}</p>
            <h1 className="page-title mb-6">{formatLongDate(fromISODate(plan.date), locale)}</h1>
            <ul className="card px-5">
              {sortEntries(plan.entries).map((e) => (
                <li key={e.id} className="last:[&>button]:border-b-0">
                  <button className="list-row" onClick={() => setOpen(e)}>
                    <span className="w-[84px] text-[13px] text-gray-500 shrink-0">{t(`slot.${e.meal_slot}`)}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[15px] font-medium">{e.recipe.name}</span>
                      <span className="block text-xs text-gray-500">{kcal(e.total_calories)} kcal</span>
                    </span>
                    <ChevronRight size={18} className="text-gray-400" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-gray-500 mt-4">{fmt(t('week.dayTotal'), { n: kcal(plan.actual_calories), goal: kcal(plan.target_calories) })}</p>
          </>
        )}
      </div>

      {open && (
        <RecipeSheet
          recipe={open.recipe}
          factor={scaleFactor(open)}
          servingsLabel={fmt(t('today.portions'), { n: formatQty(open.servings) })}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
