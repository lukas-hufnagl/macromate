/**
 * Körperdaten-Eingabe – gemeinsam genutzt vom Onboarding und vom Profil.
 * Die Grenzen entsprechen den Prüfungen im Backend (schemas/user.py).
 */
import clsx from 'clsx';
import type { ActivityLevel, FitnessGoal, Gender } from '../types';
import { useI18nStore } from '../stores/i18nStore';

export interface BodyData {
  gender: Gender | null;
  age: number | '';
  height_cm: number | '';
  weight_kg: number | '';
  activity_level: ActivityLevel | null;
  goal: FitnessGoal | null;
}

export const LIMITS = {
  age: [14, 100],
  height_cm: [100, 250],
  weight_kg: [30, 300],
} as const;

export const GENDERS: Gender[] = ['female', 'male', 'other'];
export const ACTIVITIES: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'very_active'];
export const GOALS: FitnessGoal[] = ['lose', 'maintain', 'gain'];

const inRange = (v: number | '', [min, max]: readonly [number, number]) => v !== '' && v >= min && v <= max;

export function aboutValid(d: BodyData) {
  return d.gender !== null && inRange(d.age, LIMITS.age) && inRange(d.height_cm, LIMITS.height_cm) && inRange(d.weight_kg, LIMITS.weight_kg);
}

export function bodyValid(d: BodyData) {
  return aboutValid(d) && d.activity_level !== null && d.goal !== null;
}

export function toPayload(d: BodyData) {
  return {
    gender: d.gender,
    age: Number(d.age),
    height_cm: Number(d.height_cm),
    weight_kg: Number(d.weight_kg),
    activity_level: d.activity_level,
    goal: d.goal,
  };
}

interface Props {
  value: BodyData;
  onChange: (v: BodyData) => void;
}

/** Geschlecht, Alter, Größe, Gewicht */
export function AboutFields({ value, onChange }: Props) {
  const { t } = useI18nStore();
  const num = (key: 'age' | 'height_cm' | 'weight_kg', unit: string, label: string) => {
    const [min, max] = LIMITS[key];
    const v = value[key];
    const invalid = v !== '' && !inRange(v, LIMITS[key]);
    return (
      <div>
        <label htmlFor={`body-${key}`} className="input-label">
          {label}
        </label>
        <div className="relative">
          <input
            id={`body-${key}`}
            type="number"
            inputMode={key === 'weight_kg' ? 'decimal' : 'numeric'}
            className={clsx('input pr-12', invalid && 'border-tomato-600 focus:ring-tomato-600/30')}
            value={v}
            min={min}
            max={max}
            step={key === 'weight_kg' ? 0.5 : 1}
            onChange={(e) => onChange({ ...value, [key]: e.target.value === '' ? '' : Number(e.target.value) })}
            aria-invalid={invalid}
            required
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none">{unit}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="input-label">{t('body.gender')}</legend>
        <div className="segmented grid-cols-3">
          {GENDERS.map((g) => (
            <button
              key={g}
              type="button"
              className={value.gender === g ? 'segment-active' : 'segment'}
              aria-pressed={value.gender === g}
              onClick={() => onChange({ ...value, gender: g })}
            >
              {t(`body.gender.${g}`)}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-3 gap-3">
        {num('age', t('body.yearsUnit'), t('body.age'))}
        {num('height_cm', 'cm', t('body.height'))}
        {num('weight_kg', 'kg', t('body.weight'))}
      </div>
    </div>
  );
}

/** Aktivität und Ziel */
export function DayFields({ value, onChange }: Props) {
  const { t } = useI18nStore();
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="input-label">{t('body.activity')}</legend>
        <div className="space-y-2">
          {ACTIVITIES.map((a) => {
            const active = value.activity_level === a;
            return (
              <button
                key={a}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...value, activity_level: a })}
                className={clsx(
                  'w-full flex items-center justify-between gap-3 min-h-[56px] px-4 rounded-xl border text-left transition-colors',
                  active ? 'border-basil-600 bg-basil-50 ring-1 ring-basil-600' : 'border-line bg-white hover:bg-gray-50',
                )}
              >
                <span>
                  <span className="block text-[15px] font-semibold">{t(`body.activity.${a}`)}</span>
                  <span className="block text-[13px] text-gray-500">{t(`body.activity.${a}.desc`)}</span>
                </span>
                <span
                  className={clsx(
                    'w-5 h-5 rounded-full border-2 shrink-0',
                    active ? 'border-basil-600 bg-basil-600 shadow-[inset_0_0_0_3px_#fff]' : 'border-gray-300',
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className="input-label">{t('body.goal')}</legend>
        <div className="segmented grid-cols-3">
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              className={clsx(value.goal === g ? 'segment-active' : 'segment', 'px-1 text-[13px] sm:text-sm')}
              aria-pressed={value.goal === g}
              onClick={() => onChange({ ...value, goal: g })}
            >
              {t(`body.goal.${g}`)}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
