/**
 * Heute – was gibt's jetzt, was den Rest des Tages, was fehlt noch.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Check, ChevronRight, Loader2 } from 'lucide-react';
import type { MealPlan, MealPlanEntry } from '../types';
import { mealPlanAPI } from '../services/api';
import { useGoalStore } from '../stores/goalStore';
import { useI18nStore } from '../stores/i18nStore';
import { useConfirm } from '../components/ConfirmDialog';
import PageHeader from '../components/PageHeader';
import RecipeSheet from '../components/RecipeSheet';
import { formatLongDate, todayISO } from '../lib/dates';
import { currentSlot, kcal, scaleFactor, sortEntries, SLOT_ORDER, formatQty } from '../lib/recipes';
import { errorMessage, fmt } from '../lib/format';
import { ShopIcon } from '../components/ui/NavIcons';

export default function TodayPage() {
  const t = useI18nStore((s) => s.t);
  const locale = useI18nStore((s) => s.locale);
  const goals = useGoalStore((s) => s.goals);
  const { confirm } = useConfirm();

  const today = todayISO();
  const [plan, setPlan] = useState<MealPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [open, setOpen] = useState<MealPlanEntry | null>(null);

  useEffect(() => {
    let alive = true;
    mealPlanAPI
      .getAll({ start_date: today, end_date: today })
      .then((plans) => alive && setPlan(plans.find((p) => p.date === today) ?? null))
      .catch(() => alive && toast.error(t('general.error')))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [today, t]);

  const planDay = async (replace = false) => {
    if (replace) {
      const ok = await confirm({
        title: t('today.replanTitle'),
        message: t('today.replanText'),
        confirmText: t('today.replan'),
      });
      if (!ok) return;
    }
    setGenerating(true);
    try {
      setPlan(await mealPlanAPI.generate({ date: today, goals }));
      toast.success(t('today.planned'));
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    } finally {
      setGenerating(false);
    }
  };

  const entries = useMemo(() => (plan ? sortEntries(plan.entries) : []), [plan]);

  // Hauptkarte: die Mahlzeit, die jetzt (oder als Nächstes) dran ist
  const hero = useMemo(() => {
    if (!entries.length) return null;
    const now = SLOT_ORDER.indexOf(currentSlot(new Date().getHours()));
    return (
      entries.find((e) => e.meal_slot !== 'snack' && SLOT_ORDER.indexOf(e.meal_slot) >= now) ??
      entries[entries.length - 1]
    );
  }, [entries]);
  const rest = entries.filter((e) => e !== hero);
  const heroIdx = hero ? SLOT_ORDER.indexOf(hero.meal_slot) : -1;

  const progress = plan && plan.target_calories > 0 ? Math.min(100, (plan.actual_calories / plan.target_calories) * 100) : 0;

  return (
    <div className="animate-fade-in">
      <PageHeader eyebrow={formatLongDate(new Date(), locale)} title={t('today.title')} />

      {loading ? (
        <div className="space-y-4" aria-busy="true">
          <div className="skeleton h-64" />
          <div className="skeleton h-40" />
        </div>
      ) : !plan || !hero ? (
        <section className="card p-6 sm:p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">{t('today.emptyTitle')}</h2>
          <p className="text-[15px] text-gray-500 mt-2 max-w-sm mx-auto">{t('today.emptyText')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <button className="btn-primary" onClick={() => planDay(false)} disabled={generating}>
              {generating && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {t('today.planDay')}
            </button>
            <Link to="/week" className="btn-secondary">
              {t('today.toWeek')}
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-7">
          {/* ── Jetzt dran ── */}
          <section className="card p-5 sm:p-6 space-y-4" aria-labelledby="hero-title">
            <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.02em] uppercase text-tomato-700">
              <span className="w-2 h-2 rounded-full bg-tomato-500" aria-hidden="true" />
              {t(`slot.${hero.meal_slot}`)}
            </p>
            <div>
              <h2 id="hero-title" className="font-display text-[26px] leading-tight font-semibold">
                {hero.recipe.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1.5">
                {fmt(t('today.portions'), { n: formatQty(hero.servings) })} · {kcal(hero.total_calories)} kcal
              </p>
            </div>
            {hero.recipe.ingredients?.length > 0 && (
              <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-xl">
                <span className="text-tomato-700 shrink-0">
                  <ShopIcon size={20} />
                </span>
                <p className="text-sm flex-1 min-w-0 truncate">
                  {hero.recipe.ingredients
                    .slice(0, 4)
                    .map((i) => i.name)
                    .join(', ')}
                  {hero.recipe.ingredients.length > 4 ? ' …' : ''}
                </p>
                <Link to="/shopping" className="text-sm font-semibold text-basil-600 py-2 shrink-0">
                  {t('today.toList')}
                </Link>
              </div>
            )}
            <div className="flex gap-3">
              <button className="btn-primary flex-1" onClick={() => setOpen(hero)}>
                {t('today.openRecipe')}
              </button>
              <button className="btn-secondary" onClick={() => planDay(true)} disabled={generating}>
                {generating ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : t('today.replanShort')}
              </button>
            </div>
          </section>

          {/* ── Rest des Tages ── */}
          {rest.length > 0 && (
            <section aria-labelledby="rest-title">
              <h2 id="rest-title" className="section-title">
                {t('today.rest')}
              </h2>
              <ul>
                {rest.map((e) => {
                  const done = SLOT_ORDER.indexOf(e.meal_slot) < heroIdx;
                  return (
                    <li key={e.id}>
                      <button className="list-row px-1" onClick={() => setOpen(e)}>
                        <span className="w-[84px] text-[13px] text-gray-500 shrink-0">{t(`slot.${e.meal_slot}`)}</span>
                        <span className="flex-1 min-w-0">
                          <span className={done ? 'block text-[15px] font-medium text-gray-500' : 'block text-[15px] font-medium'}>
                            {e.recipe.name}
                          </span>
                          <span className="block text-xs text-gray-500">{kcal(e.total_calories)} kcal</span>
                        </span>
                        {done ? (
                          <Check size={18} className="text-basil-600" aria-label={t('today.done')} />
                        ) : (
                          <ChevronRight size={18} className="text-gray-400" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* ── Tagesziel, bewusst klein ── */}
          <section aria-label={t('today.goal')}>
            <div className="flex justify-between text-[13px] text-gray-500 mb-2">
              <span>{t('today.goal')}</span>
              <span>
                <strong className="text-ink font-semibold">{kcal(plan.actual_calories)}</strong>{' '}
                {fmt(t('today.ofKcal'), { n: kcal(plan.target_calories) })}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
              <div className="h-full rounded-full bg-basil-600" style={{ width: `${progress}%` }} />
            </div>
          </section>
        </div>
      )}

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
