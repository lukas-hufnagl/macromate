/**
 * Rezepte – eigene Sammlung, Favoriten und Vorlagen zum Entdecken.
 */

import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronRight, Heart, Loader2, Search } from 'lucide-react';
import clsx from 'clsx';
import type { Recipe, RecipeCreate, RecipeUpdate } from '../types';
import { recipesAPI } from '../services/api';
import { useRecipeStore } from '../stores/recipeStore';
import { useSubscriptionStore } from '../stores/subscriptionStore';
import { useI18nStore } from '../stores/i18nStore';
import { useConfirm } from '../components/ConfirmDialog';
import PageHeader from '../components/PageHeader';
import RecipeSheet from '../components/RecipeSheet';
import RecipeForm from '../components/RecipeForm';
import { kcal, recipeInitial, tileFor } from '../lib/recipes';
import { errorMessage, fmt } from '../lib/format';

type Tab = 'mine' | 'favorites' | 'discover';
const CATEGORIES = ['vegan', 'vegetarisch', 'fleisch', 'fisch'];

/** Vorlage aus der Bibliothek (noch ohne id) */
type Template = Omit<Recipe, 'id' | 'user_id'> & { id?: number; user_id?: number };

export default function RecipesPage() {
  const t = useI18nStore((s) => s.t);
  const { recipes, isLoading, fetchRecipes, createRecipe, updateRecipe, deleteRecipe } = useRecipeStore();
  const { favorites, fetchFavorites, toggleFavorite } = useSubscriptionStore();
  const { confirm } = useConfirm();

  const [tab, setTab] = useState<Tab>('mine');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [discover, setDiscover] = useState<Template[] | null>(null);
  const [open, setOpen] = useState<Template | null>(null);
  const [formFor, setFormFor] = useState<Recipe | 'new' | null>(null);
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState<string | null>(null);

  useEffect(() => {
    fetchRecipes();
    fetchFavorites();
  }, [fetchRecipes, fetchFavorites]);

  useEffect(() => {
    if (tab !== 'discover' || discover) return;
    recipesAPI
      .discover()
      .then((list) => setDiscover(list as Template[]))
      .catch(() => toast.error(t('general.error')));
  }, [tab, discover, t]);

  const source: Template[] = tab === 'discover' ? discover ?? [] : tab === 'favorites' ? recipes.filter((r) => favorites.has(r.id)) : recipes;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((r) => (!q || r.name.toLowerCase().includes(q)) && (!category || r.category === category));
  }, [source, query, category]);

  const save = async (data: RecipeCreate | RecipeUpdate) => {
    setSaving(true);
    try {
      if (formFor && formFor !== 'new') {
        await updateRecipe(formFor.id, data);
        toast.success(t('recipes.saved'));
      } else {
        await createRecipe(data as RecipeCreate);
        toast.success(t('recipes.created'));
      }
      setFormFor(null);
      setOpen(null);
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (r: Recipe) => {
    const ok = await confirm({ title: t('recipes.deleteTitle'), message: fmt(t('recipes.deleteText'), { name: r.name }), confirmText: t('week.delete') });
    if (!ok) return;
    try {
      await deleteRecipe(r.id);
      setOpen(null);
      toast.success(t('recipes.deleted'));
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    }
  };

  const addTemplate = async (r: Template) => {
    setAdding(r.name);
    try {
      await createRecipe({
        name: r.name,
        description: r.description || '',
        instructions: r.instructions || '',
        category: r.category,
        meal_type: r.meal_type,
        calories: r.calories,
        protein: r.protein,
        fat: r.fat,
        carbs: r.carbs,
        servings: r.servings || 1,
        ingredients: (r.ingredients || []).map(({ name, quantity, unit }) => ({ name, quantity, unit })),
      });
      toast.success(fmt(t('recipes.added'), { name: r.name }));
      setOpen(null);
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    } finally {
      setAdding(null);
    }
  };

  const mineNames = useMemo(() => new Set(recipes.map((r) => r.name)), [recipes]);
  const eyebrow =
    tab === 'discover' ? fmt(t('recipes.countDiscover'), { n: discover?.length ?? 0 }) : fmt(t('recipes.countMine'), { n: recipes.length });

  const openIsMine = open && open.id !== undefined && tab !== 'discover';

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={eyebrow}
        title={t('recipes.title')}
        actions={
          <button className="btn-primary min-h-[44px] rounded-full px-4 text-sm" onClick={() => setFormFor('new')}>
            {t('recipes.new')}
          </button>
        }
      />

      <div className="relative mb-3">
        <label htmlFor="recipe-search" className="sr-only">
          {t('recipes.search')}
        </label>
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
        <input id="recipe-search" className="input pl-11" placeholder={t('recipes.searchPlaceholder')} value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="segmented grid-cols-3 mb-3" role="tablist" aria-label={t('recipes.source')}>
        {(['mine', 'favorites', 'discover'] as Tab[]).map((id) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'segment-active' : 'segment'} onClick={() => setTab(id)}>
            {t(`recipes.tab.${id}`)}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 mb-4 -mx-5 px-5 sm:mx-0 sm:px-0" role="group" aria-label={t('recipes.filter')}>
        <button className={category === '' ? 'chip-active' : 'chip'} onClick={() => setCategory('')} aria-pressed={category === ''}>
          {t('recipes.all')}
        </button>
        {CATEGORIES.map((c) => (
          <button key={c} className={category === c ? 'chip-active' : 'chip'} onClick={() => setCategory(category === c ? '' : c)} aria-pressed={category === c}>
            {t(`category.${c}`)}
          </button>
        ))}
      </div>

      {(tab === 'discover' ? !discover : isLoading && !recipes.length) ? (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-[72px]" />
          ))}
        </div>
      ) : shown.length === 0 ? (
        <section className="card p-6 text-center">
          <h2 className="font-display text-xl font-semibold">{t(`recipes.empty.${tab}`)}</h2>
          {tab === 'mine' && !query && !category && (
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
              <button className="btn-primary" onClick={() => setFormFor('new')}>
                {t('recipes.new')}
              </button>
              <button className="btn-secondary" onClick={() => setTab('discover')}>
                {t('recipes.toDiscover')}
              </button>
            </div>
          )}
        </section>
      ) : (
        <ul>
          {shown.map((r) => {
            const tile = tileFor(r.category);
            const fav = r.id !== undefined && favorites.has(r.id);
            return (
              <li key={r.id ?? r.name}>
                <button className="list-row min-h-[72px]" onClick={() => setOpen(r)}>
                  <span aria-hidden="true" className={clsx('flex items-center justify-center w-[52px] h-[52px] rounded-[14px] font-display text-[22px] font-semibold shrink-0', tile.bg, tile.ink)}>
                    {recipeInitial(r)}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex items-center gap-1.5 text-[15px] font-medium">
                      <span className="truncate">{r.name}</span>
                      {fav && tab !== 'favorites' && <Heart size={14} className="text-tomato-600 fill-tomato-600 shrink-0" aria-label={t('recipes.favorite')} />}
                    </span>
                    <span className="block text-[13px] text-gray-500">
                      {kcal(r.calories)} kcal · {t(`category.${r.category}`)}
                      {tab === 'discover' && mineNames.has(r.name) ? ` · ${t('recipes.inMine')}` : ''}
                    </span>
                  </span>
                  <ChevronRight size={18} className="text-gray-400 shrink-0" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {open && (
        <RecipeSheet
          recipe={open as Recipe}
          onClose={() => setOpen(null)}
          actions={
            openIsMine ? (
              <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
                <button
                  className="icon-btn w-12 h-12 rounded-xl"
                  onClick={() => toggleFavorite(open.id as number)}
                  aria-pressed={favorites.has(open.id as number)}
                  aria-label={t('recipes.favorite')}
                >
                  <Heart size={20} className={favorites.has(open.id as number) ? 'text-tomato-600 fill-tomato-600' : 'text-ink'} aria-hidden="true" />
                </button>
                <button className="btn-secondary" onClick={() => setFormFor(open as Recipe)}>
                  {t('recipes.edit')}
                </button>
                <button className="btn-danger" onClick={() => remove(open as Recipe)}>
                  {t('week.delete')}
                </button>
              </div>
            ) : (
              <button className="btn-primary w-full" onClick={() => addTemplate(open)} disabled={adding === open.name || mineNames.has(open.name)}>
                {adding === open.name && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
                {mineNames.has(open.name) ? t('recipes.inMine') : t('recipes.addToMine')}
              </button>
            )
          }
        />
      )}

      {formFor && (
        <RecipeForm recipe={formFor === 'new' ? null : formFor} onSubmit={save} onClose={() => setFormFor(null)} isLoading={saving} />
      )}
    </div>
  );
}
