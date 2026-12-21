/**
 * Einkauf – automatisch aus dem Plan, nach Regal sortiert, zum Abhaken.
 * Eigene Einträge und Haken bleiben auf dem Gerät gespeichert.
 */

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Check, Plus, X } from 'lucide-react';
import clsx from 'clsx';
import type { ShoppingList } from '../types';
import { mealPlanAPI } from '../services/api';
import { useI18nStore } from '../stores/i18nStore';
import PageHeader from '../components/PageHeader';
import { addDays, startOfWeek, toISODate } from '../lib/dates';
import { formatQty } from '../lib/recipes';
import { fmt } from '../lib/format';
import { AISLE_ORDER, aisleFor, type Aisle } from '../lib/aisles';

type Range = 'this' | 'next';

interface Row {
  key: string;
  name: string;
  qty?: string;
  aisle: Aisle;
  own?: boolean;
}

const CHECK_KEY = 'macromate-shopping-checked';
const EXTRA_KEY = 'macromate-shopping-extra';

function readJSON<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function rangeDates(range: Range): [string, string] {
  const now = new Date();
  const monday = startOfWeek(now);
  if (range === 'this') return [toISODate(now), toISODate(addDays(monday, 6))];
  return [toISODate(addDays(monday, 7)), toISODate(addDays(monday, 13))];
}

export default function ShoppingPage() {
  const t = useI18nStore((s) => s.t);
  const [range, setRange] = useState<Range>('this');
  const [list, setList] = useState<ShoppingList | null>(null);
  const [loading, setLoading] = useState(true);
  const [checked, setChecked] = useState<Record<string, boolean>>(() => readJSON(CHECK_KEY, {}));
  const [extra, setExtra] = useState<{ id: string; name: string }[]>(() => readJSON(EXTRA_KEY, []));
  const [draft, setDraft] = useState('');

  const [start, end] = rangeDates(range);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    mealPlanAPI
      .getShoppingList(start, end)
      .then((l) => alive && setList(l))
      .catch(() => alive && toast.error(t('general.error')))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [start, end, t]);

  useEffect(() => localStorage.setItem(CHECK_KEY, JSON.stringify(checked)), [checked]);
  useEffect(() => localStorage.setItem(EXTRA_KEY, JSON.stringify(extra)), [extra]);

  const rows: Row[] = useMemo(() => {
    const fromPlan: Row[] = (list?.items ?? []).map((i) => ({
      key: `${start}|${i.name}|${i.unit}`,
      name: i.name,
      qty: `${formatQty(i.total_quantity)} ${i.unit}`,
      aisle: aisleFor(i.name),
    }));
    const own: Row[] = extra.map((e) => ({ key: `own|${e.id}`, name: e.name, aisle: 'own', own: true }));
    return [...fromPlan, ...own];
  }, [list, extra, start]);

  const groups = AISLE_ORDER.map((a) => ({ aisle: a, rows: rows.filter((r) => r.aisle === a) })).filter((g) => g.rows.length);
  const open = rows.filter((r) => !checked[r.key]).length;

  const toggle = (key: string) => setChecked((c) => ({ ...c, [key]: !c[key] }));

  const addItem = (e: FormEvent) => {
    e.preventDefault();
    const name = draft.trim();
    if (!name) return;
    setExtra((x) => [...x, { id: `${Date.now()}`, name: name.slice(0, 80) }]);
    setDraft('');
  };

  const removeOwn = (key: string) => {
    const id = key.replace('own|', '');
    setExtra((x) => x.filter((e) => e.id !== id));
  };

  const clearDone = () => {
    setExtra((x) => x.filter((e) => !checked[`own|${e.id}`]));
    setChecked({});
  };

  const share = async () => {
    const text = groups
      .map((g) => `${t(`aisle.${g.aisle}`)}\n${g.rows.filter((r) => !checked[r.key]).map((r) => `• ${r.name}${r.qty ? ` – ${r.qty}` : ''}`).join('\n')}`)
      .join('\n\n');
    try {
      if (navigator.share) await navigator.share({ title: t('shop.title'), text });
      else {
        await navigator.clipboard.writeText(text);
        toast.success(t('shop.copied'));
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') toast.error(t('general.error'));
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={rows.length ? fmt(t('shop.open'), { n: open, total: rows.length }) : t('shop.subtitle')}
        title={t('shop.title')}
        actions={
          rows.length > 0 && (
            <button className="btn-secondary min-h-[44px] rounded-full px-4 text-sm" onClick={share}>
              {t('shop.share')}
            </button>
          )
        }
      />

      <div className="segmented grid-cols-2 mb-4" role="tablist" aria-label={t('shop.range')}>
        {(['this', 'next'] as Range[]).map((r) => (
          <button key={r} role="tab" aria-selected={range === r} className={range === r ? 'segment-active' : 'segment'} onClick={() => setRange(r)}>
            {t(`shop.range.${r}`)}
          </button>
        ))}
      </div>

      <form onSubmit={addItem} className="flex gap-2 mb-6">
        <label htmlFor="add-item" className="sr-only">
          {t('shop.addLabel')}
        </label>
        <input id="add-item" className="input flex-1" placeholder={t('shop.addPlaceholder')} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={80} />
        <button type="submit" className="btn-primary w-12 px-0" aria-label={t('shop.add')} disabled={!draft.trim()}>
          <Plus size={20} aria-hidden="true" />
        </button>
      </form>

      {loading ? (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-14" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <section className="card p-6 text-center">
          <h2 className="font-display text-xl font-semibold">{t('shop.emptyTitle')}</h2>
          <p className="text-[15px] text-gray-500 mt-2">{t('shop.emptyText')}</p>
          <Link to="/week" className="btn-primary mt-5">
            {t('today.toWeek')}
          </Link>
        </section>
      ) : (
        <div className="space-y-6">
          {groups.map((g) => (
            <section key={g.aisle} aria-labelledby={`aisle-${g.aisle}`}>
              <h2 id={`aisle-${g.aisle}`} className="section-title">
                {t(`aisle.${g.aisle}`)}
              </h2>
              <ul>
                {g.rows.map((r) => {
                  const done = !!checked[r.key];
                  return (
                    <li key={r.key} className="flex items-center border-b border-gray-200">
                      <button
                        className="flex-1 flex items-center gap-3.5 min-h-[56px] text-left"
                        onClick={() => toggle(r.key)}
                        aria-pressed={done}
                      >
                        <span
                          className={clsx(
                            'flex items-center justify-center w-6 h-6 rounded-[7px] border-[1.5px] shrink-0 transition-colors',
                            done ? 'bg-basil-600 border-basil-600' : 'bg-white border-gray-300'
                          )}
                        >
                          {done && <Check size={14} strokeWidth={3} className="text-white" aria-hidden="true" />}
                        </span>
                        <span className={clsx('flex-1 text-[15px] font-medium', done && 'line-through text-gray-500')}>{r.name}</span>
                        {r.qty && <span className="text-sm text-gray-500 whitespace-nowrap">{r.qty}</span>}
                      </button>
                      {r.own && (
                        <button className="w-11 h-11 inline-flex items-center justify-center text-gray-400 hover:text-ink" onClick={() => removeOwn(r.key)} aria-label={fmt(t('shop.remove'), { name: r.name })}>
                          <X size={16} aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          {open < rows.length && (
            <button className="btn-ghost w-full" onClick={clearDone}>
              {t('shop.clearDone')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
