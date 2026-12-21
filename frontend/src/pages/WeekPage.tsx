/**
 * Woche – jeder Tag eine Zeile, leere Tage mit einem Tipp planen.
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import type { MealPlan, MealPlanEntry } from '../types';
import { mealPlanAPI } from '../services/api';
import { useGoalStore } from '../stores/goalStore';
import { useI18nStore } from '../stores/i18nStore';
import { useConfirm } from '../components/ConfirmDialog';
import PageHeader from '../components/PageHeader';
import Sheet from '../components/Sheet';
import RecipeSheet from '../components/RecipeSheet';
import { addDays, formatLongDate, formatRange, startOfWeek, toISODate, todayISO, weekdayShort } from '../lib/dates';
import { formatQty, kcal, scaleFactor, sortEntries } from '../lib/recipes';
import { errorMessage, fmt } from '../lib/format';

export default function WeekPage() {
  const t = useI18nStore((s) => s.t);
  const locale = useI18nStore((s) => s.locale);
  const goals = useGoalStore((s) => s.goals);
  const { confirm } = useConfirm();

  const today = todayISO();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [plans, setPlans] = useState<Record<string, MealPlan>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null); // Datum, das gerade geplant wird
  const [filling, setFilling] = useState(false);
  const [openDay, setOpenDay] = useState<string | null>(null);
  const [openEntry, setOpenEntry] = useState<MealPlanEntry | null>(null);

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);
  const startISO = toISODate(days[0]);
  const endISO = toISODate(days[6]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await mealPlanAPI.getAll({ start_date: startISO, end_date: endISO });
      setPlans(Object.fromEntries(list.map((p) => [p.date, p])));
    } catch {
      toast.error(t('general.error'));
    } finally {
      setLoading(false);
    }
  }, [startISO, endISO, t]);

  useEffect(() => {
    load();
  }, [load]);

  const planDay = async (date: string) => {
    setBusy(date);
    try {
      const plan = await mealPlanAPI.generate({ date, goals });
      setPlans((prev) => ({ ...prev, [date]: plan }));
      return true;
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
      return false;
    } finally {
      setBusy(null);
    }
  };

  const freeDays = days.map(toISODate).filter((d) => d >= today && !plans[d]);

  const fillFree = async () => {
    setFilling(true);
    let count = 0;
    for (const d of freeDays) {
      if (await planDay(d)) count += 1;
    }
    setFilling(false);
    if (count) toast.success(fmt(t('week.filled'), { n: count }));
  };

  const replan = async (date: string) => {
    const ok = await confirm({ title: t('today.replanTitle'), message: t('today.replanText'), confirmText: t('today.replan'), variant: 'info' });
    if (ok && (await planDay(date))) toast.success(t('today.planned'));
  };

  const removePlan = async (date: string) => {
    const plan = plans[date];
    if (!plan) return;
    const ok = await confirm({ title: t('week.deleteTitle'), message: t('week.deleteText'), confirmText: t('week.delete') });
    if (!ok) return;
    try {
      await mealPlanAPI.delete(plan.id);
      setPlans((prev) => {
        const next = { ...prev };
        delete next[date];
        return next;
      });
      setOpenDay(null);
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    }
  };

  const sharePlan = async (date: string) => {
    const plan = plans[date];
    if (!plan) return;
    try {
      const token = plan.share_token || (await mealPlanAPI.share(plan.id));
      setPlans((prev) => ({ ...prev, [date]: { ...plan, share_token: token } }));
      const url = `${window.location.origin}/shared/${token}`;
      if (navigator.share) {
        await navigator.share({ title: 'MacroMate', url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success(t('week.linkCopied'));
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') toast.error(t('general.error'));
    }
  };

  const slotLine = (plan: MealPlan, slot: string) => plan.entries.find((e) => e.meal_slot === slot)?.recipe.name;
  const dayPlan = openDay ? plans[openDay] : null;

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={formatRange(days[0], days[6], locale)}
        title={t('week.title')}
        actions={
          <>
            <button className="icon-btn" onClick={() => setWeekStart((w) => addDays(w, -7))} aria-label={t('week.prev')}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button className="icon-btn" onClick={() => setWeekStart((w) => addDays(w, 7))} aria-label={t('week.next')}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        }
      />

      {loading ? (
        <div className="space-y-2" aria-busy="true">
          {days.map((d) => (
            <div key={d.toISOString()} className="skeleton h-16" />
          ))}
        </div>
      ) : (
        <>
          <ul className="mb-6">
            {days.map((d) => {
              const iso = toISODate(d);
              const plan = plans[iso];
              const isToday = iso === today;
              const isPast = iso < today;
              return (
                <li key={iso} className="flex items-center gap-3.5 min-h-[72px] py-2 border-b border-gray-200">
                  <span
                    className={clsx(
                      'flex flex-col items-center justify-center w-12 h-[52px] rounded-[14px] shrink-0',
                      isToday ? 'bg-basil-600 text-white' : 'bg-white border border-line'
                    )}
                    aria-label={formatLongDate(d, locale)}
                  >
                    <span className={clsx('text-[11px] font-semibold tracking-wide', isToday ? 'text-basil-200' : 'text-gray-500')}>
                      {weekdayShort(d, locale)}
                    </span>
                    <span className="font-display text-[19px] font-semibold leading-none mt-0.5">{d.getDate()}</span>
                  </span>

                  {plan ? (
                    <button className="flex-1 min-w-0 text-left py-1" onClick={() => setOpenDay(iso)}>
                      {(['mittagessen', 'abendessen'] as const).map((slot) => (
                        <span key={slot} className="flex gap-2.5 items-baseline">
                          <span className="w-12 text-xs text-gray-500 shrink-0">{t(`slot.short.${slot}`)}</span>
                          <span className="text-sm font-medium truncate">{slotLine(plan, slot) ?? '–'}</span>
                        </span>
                      ))}
                    </button>
                  ) : isPast ? (
                    <span className="flex-1 text-sm text-gray-500">{t('week.nothingPlanned')}</span>
                  ) : (
                    <span className="flex-1 flex items-center">
                      <button
                        className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-semibold text-basil-600"
                        onClick={async () => {
                          if (await planDay(iso)) toast.success(t('today.planned'));
                        }}
                        disabled={!!busy || filling}
                      >
                        {busy === iso && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                        {t('week.planThis')}
                      </button>
                    </span>
                  )}

                  {plan && (
                    <ChevronRight size={18} className="text-gray-400 shrink-0" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>

          <button className="btn-dashed w-full" onClick={fillFree} disabled={!freeDays.length || filling || !!busy}>
            {filling && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
            {freeDays.length ? fmt(t('week.fillFree'), { n: freeDays.length }) : t('week.allPlanned')}
          </button>
        </>
      )}

      {openDay && dayPlan && !openEntry && (
        <Sheet
          title={formatLongDate(new Date(openDay + 'T12:00:00'), locale)}
          onClose={() => setOpenDay(null)}
          footer={
            <div className="grid grid-cols-3 gap-2">
              <button className="btn-secondary px-2" onClick={() => sharePlan(openDay)}>
                {t('week.share')}
              </button>
              <button className="btn-secondary px-2" onClick={() => replan(openDay)} disabled={!!busy || openDay < today}>
                {busy === openDay ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : t('today.replanShort')}
              </button>
              <button className="btn-danger px-2" onClick={() => removePlan(openDay)}>
                {t('week.delete')}
              </button>
            </div>
          }
        >
          <ul>
            {sortEntries(dayPlan.entries).map((e) => (
              <li key={e.id}>
                <button className="list-row" onClick={() => setOpenEntry(e)}>
                  <span className="w-[84px] text-[13px] text-gray-500 shrink-0">{t(`slot.${e.meal_slot}`)}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[15px] font-medium">{e.recipe.name}</span>
                    <span className="block text-xs text-gray-500">
                      {fmt(t('today.portions'), { n: formatQty(e.servings) })} · {kcal(e.total_calories)} kcal
                    </span>
                  </span>
                  <ChevronRight size={18} className="text-gray-400" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-gray-500 mt-4">
            {fmt(t('week.dayTotal'), { n: kcal(dayPlan.actual_calories), goal: kcal(dayPlan.target_calories) })}
          </p>
        </Sheet>
      )}

      {openEntry && (
        <RecipeSheet
          recipe={openEntry.recipe}
          factor={scaleFactor(openEntry)}
          servingsLabel={fmt(t('today.portions'), { n: formatQty(openEntry.servings) })}
          onClose={() => setOpenEntry(null)}
        />
      )}
    </div>
  );
}
