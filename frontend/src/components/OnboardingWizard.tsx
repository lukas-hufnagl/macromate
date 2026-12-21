/**
 * MacroMate – Onboarding
 * Zwei kurze Schritte + Ergebnis. „Später“ ist immer möglich,
 * dann wird mit Standardzielen geplant und im Profil nachgeholt.
 */
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { profileAPI } from '../services/api';
import { useGoalStore } from '../stores/goalStore';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import { fmt } from '../lib/format';
import { localeTag } from '../lib/dates';
import type { TDEEResult } from '../types';
import { Logo } from './ui/NavIcons';
import { AboutFields, DayFields, aboutValid, bodyValid, toPayload, type BodyData } from './BodyDataFields';

interface Props {
  onComplete: () => void;
  onSkip: () => void;
}

export function goalsFromTDEE(r: TDEEResult) {
  return { calories: r.target_calories, protein: r.protein_g, fat: r.fat_g, carbs: r.carbs_g };
}

export default function OnboardingWizard({ onComplete, onSkip }: Props) {
  const { t, locale } = useI18nStore();
  const setGoals = useGoalStore((s) => s.setGoals);
  const checkAuth = useAuthStore((s) => s.checkAuth);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<TDEEResult | null>(null);
  const [data, setData] = useState<BodyData>({
    gender: null,
    age: '',
    height_cm: '',
    weight_kg: '',
    activity_level: null,
    goal: null,
  });

  const canNext = step === 0 ? aboutValid(data) : step === 1 ? bodyValid(data) : true;

  const next = async () => {
    if (step === 1) {
      setBusy(true);
      try {
        setResult(await profileAPI.previewTDEE(toPayload(data)));
        setStep(2);
      } catch {
        toast.error(t('onb.error'));
      } finally {
        setBusy(false);
      }
      return;
    }
    setStep((s) => s + 1);
  };

  const finish = async () => {
    setBusy(true);
    try {
      await profileAPI.update(toPayload(data));
      if (result) setGoals(goalsFromTDEE(result));
      await checkAuth();
      onComplete();
    } catch {
      toast.error(t('general.error'));
      setBusy(false);
    }
  };

  const titles = [t('onb.aboutTitle'), t('onb.dayTitle'), t('onb.resultTitle')];

  return (
    <div className="fixed inset-0 z-50 bg-sage overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="onb-title">
      <div className="min-h-full max-w-[480px] mx-auto px-5 pt-6 pb-8 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <Logo size={30} />
          <button className="btn-ghost h-11 px-3" onClick={onSkip}>
            {t('onb.skip')}
          </button>
        </div>

        <div className="flex gap-1.5 mb-6" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className={i <= step ? 'h-1 flex-1 rounded-full bg-basil-600' : 'h-1 flex-1 rounded-full bg-gray-300'} />
          ))}
        </div>
        <p className="eyebrow mb-1">{fmt(t('onb.step'), { n: step + 1, total: 3 })}</p>
        <h1 id="onb-title" className="font-display text-[28px] leading-tight font-semibold tracking-tight">
          {titles[step]}
        </h1>
        {step === 0 && <p className="text-[15px] text-gray-500 mt-2">{t('onb.aboutText')}</p>}

        <div className="mt-7 flex-1 animate-fade-in" key={step}>
          {step === 0 && <AboutFields value={data} onChange={setData} />}
          {step === 1 && <DayFields value={data} onChange={setData} />}
          {step === 2 && result && (
            <div className="card p-6">
              <p className="font-display text-[44px] leading-none font-semibold">
                {result.target_calories.toLocaleString(localeTag(locale))}
              </p>
              <p className="text-[15px] text-gray-500 mt-1">{t('onb.perDay')}</p>
              <dl className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-gray-200">
                {(
                  [
                    ['macro.protein', result.protein_g],
                    ['macro.carbs', result.carbs_g],
                    ['macro.fat', result.fat_g],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] text-gray-500">{t(k)}</dt>
                    <dd className="text-lg font-semibold mt-0.5">{Math.round(v)} g</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-gray-500 mt-6">{t('onb.resultText')}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button className="btn-secondary" onClick={() => setStep((s) => s - 1)} disabled={busy}>
              {t('onb.back')}
            </button>
          )}
          <button className="btn-primary flex-1" onClick={step === 2 ? finish : next} disabled={!canNext || busy}>
            {busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
            {step === 2 ? t('onb.finish') : t('onb.next')}
          </button>
        </div>
      </div>
    </div>
  );
}
