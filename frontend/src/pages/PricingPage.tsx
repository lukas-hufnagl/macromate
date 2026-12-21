/**
 * MacroMate – Pricing & Subscription Management
 * Aktueller Plan, Abo-Details und Upgrade – im ruhigen App-Stil.
 */

import { useEffect, useState } from 'react';
import { useSubscriptionStore } from '../stores/subscriptionStore';
import { subscriptionAPI } from '../services/api';
import type { Subscription } from '../types';
import { Check, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';

const PLANS = [
  {
    name: 'Free',
    price: '0',
    period: 'Für immer',
    desc: 'Perfekt zum Ausprobieren',
    features: [
      'Bis zu 10 Rezepte',
      'Tägliche Meal Plans',
      'Einkaufslisten-Export',
      'Nährwert-Tracking',
      'Deutsch & Englisch',
    ],
    variantId: null,
    popular: false,
  },
  {
    name: 'Pro',
    price: '4.99',
    period: '/Monat',
    desc: 'Für ambitionierte Meal Prepper',
    features: [
      'Unbegrenzte Rezepte',
      'Wöchentliche Meal Plans',
      'Erweiterte Makro-Filter',
      'Favoriten & Sammlungen',
      'Nährwert-Datenbank (OpenFoodFacts)',
      'Prioritäts-Support',
    ],
    variantId: 'pro',  // Replace with real Lemon Squeezy variant ID
    popular: true,
  },
  {
    name: 'Team',
    price: '9.99',
    period: '/Monat',
    desc: 'Für Familien & Teams',
    features: [
      'Alles aus Pro',
      'Bis zu 5 Mitglieder',
      'Geteilte Rezeptsammlungen',
      'Gemeinsame Meal Plans',
      'Familien-Einkaufslisten',
      'Premium-Support',
    ],
    variantId: 'team',  // Replace with real Lemon Squeezy variant ID
    popular: false,
  },
];

export default function PricingPage() {
  const { status, fetchStatus } = useSubscriptionStore();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  const currentPlan = status?.plan || 'free';
  const isPremium = status?.is_premium || false;
  const date = (d: string, long = true) =>
    new Date(d).toLocaleDateString('de-DE', long ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });

  useEffect(() => {
    fetchStatus();
    subscriptionAPI
      .getSubscription()
      .then(setSubscription)
      .catch(() => undefined);
  }, []);

  const handleUpgrade = async (variantId: string | null) => {
    if (!variantId) return;
    setLoadingPlan(variantId);
    try {
      window.location.href = await subscriptionAPI.getCheckoutUrl(variantId);
    } catch {
      toast.error('Checkout konnte nicht gestartet werden');
      setLoadingPlan(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader eyebrow={`Dein Plan: ${currentPlan.charAt(0).toUpperCase()}${currentPlan.slice(1)}`} title="Abo & Preise" />

      {isPremium && subscription && (
        <section className="card p-5 mb-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold">
              {subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)}
            </h2>
            <span
              className={clsx(
                'badge',
                subscription.status === 'active' ? 'bg-basil-100 text-basil-700' : 'bg-tomato-50 text-tomato-700',
              )}
            >
              {subscription.status === 'active' ? 'Aktiv' : subscription.status === 'cancelled' ? 'Gekündigt' : subscription.status}
            </span>
          </div>
          <dl className="mt-3 space-y-1 text-sm text-gray-500">
            {subscription.current_period_start && <div>Seit {date(subscription.current_period_start)}</div>}
            {subscription.current_period_end && !subscription.cancelled_at && (
              <div>Nächste Abrechnung am {date(subscription.current_period_end, false)}</div>
            )}
          </dl>
          {subscription.cancelled_at && (
            <p className="text-sm text-tomato-700 mt-3">
              Gekündigt am {date(subscription.cancelled_at)}.
              {subscription.current_period_end && ` Zugang bis ${date(subscription.current_period_end)}.`}
            </p>
          )}
        </section>
      )}

      <div className="space-y-4">
        {PLANS.map((plan) => {
          const isCurrent = plan.name.toLowerCase() === currentPlan;
          return (
            <section
              key={plan.name}
              className={clsx('card p-5 sm:p-6', plan.popular && !isCurrent && 'border-basil-600 ring-1 ring-basil-600')}
              aria-labelledby={`plan-${plan.name}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id={`plan-${plan.name}`} className="font-display text-xl font-semibold">
                    {plan.name}
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">{plan.desc}</p>
                </div>
                <p className="text-right shrink-0">
                  <span className="font-display text-[28px] leading-none font-semibold">
                    {plan.price === '0' ? 'Gratis' : `${plan.price.replace('.', ',')} €`}
                  </span>
                  {plan.price !== '0' && <span className="block text-[13px] text-gray-500 mt-1">pro Monat</span>}
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <Check size={16} className="mt-0.5 shrink-0 text-basil-600" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                {isCurrent ? (
                  <p className="text-sm font-semibold text-basil-600">Dein aktueller Plan</p>
                ) : plan.variantId ? (
                  <button
                    onClick={() => handleUpgrade(plan.variantId)}
                    disabled={!!loadingPlan}
                    className={clsx('w-full sm:w-auto', plan.popular ? 'btn-primary' : 'btn-secondary')}
                  >
                    {loadingPlan === plan.variantId && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                    {plan.name} wählen
                  </button>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-center text-[13px] text-gray-500 mt-6">Preise inkl. MwSt. · Jederzeit kündbar · Zahlung über Lemon Squeezy</p>
    </div>
  );
}
