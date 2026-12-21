/**
 * MacroMate – Profil
 * Eine ruhige Liste statt Tabs: Ziel, Essen, Haushalt, App, Konto.
 * Jede Änderung öffnet ein Sheet, damit die Seite selbst übersichtlich bleibt.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Copy, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import clsx from 'clsx';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import { useGoalStore } from '../stores/goalStore';
import { LOCALE_OPTIONS } from '../i18n/translations';
import { authAPI, householdAPI, profileAPI } from '../services/api';
import { useConfirm } from '../components/ConfirmDialog';
import Sheet from '../components/Sheet';
import Avatar from '../components/Avatar';
import { PasswordInput } from '../components/AuthShell';
import { AboutFields, DayFields, bodyValid, toPayload, type BodyData } from '../components/BodyDataFields';
import { goalsFromTDEE } from '../components/OnboardingWizard';
import { errorMessage, fmt } from '../lib/format';
import { localeTag } from '../lib/dates';
import { ALLERGY_OPTIONS, DIET_OPTIONS } from '../types';
import type { Household, ProfileData, TDEEResult } from '../types';

type SheetId = null | 'body' | 'food' | 'create' | 'join' | 'password' | 'delete';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, checkAuth } = useAuthStore();
  const { locale, setLocale, t } = useI18nStore();
  const setGoals = useGoalStore((s) => s.setGoals);
  const { confirm } = useConfirm();

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [tdee, setTdee] = useState<TDEEResult | null>(null);
  const [household, setHousehold] = useState<Household | null>(null);
  const [sheet, setSheet] = useState<SheetId>(null);
  const [busy, setBusy] = useState(false);

  // Formularzustände der Sheets
  const [body, setBody] = useState<BodyData>({ gender: null, age: '', height_cm: '', weight_kg: '', activity_level: null, goal: null });
  const [diet, setDiet] = useState('keine');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [hhName, setHhName] = useState('');
  const [code, setCode] = useState('');
  const [pw, setPw] = useState({ old: '', new: '', show: false });
  const [deletePw, setDeletePw] = useState('');

  useEffect(() => {
    loadProfile();
    householdAPI
      .getMine()
      .then(setHousehold)
      .catch(() => setHousehold(null));
  }, []);

  const loadProfile = async () => {
    try {
      const p = await profileAPI.get();
      setProfile(p);
      if (p.onboarding_completed) setTdee(await profileAPI.getTDEE());
    } catch {
      /* Profil noch leer */
    }
  };

  const close = () => {
    setSheet(null);
    setBusy(false);
  };

  // Hilfsfunktion: Aktion ausführen, Ladezustand und Fehler einheitlich behandeln
  const run = async (fn: () => Promise<void>, fallback = t('general.error')) => {
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      toast.error(errorMessage(err, fallback));
      setBusy(false);
    }
  };

  // ── Ziel ──
  const openBody = () => {
    setBody({
      gender: profile?.gender ?? null,
      age: profile?.age ?? '',
      height_cm: profile?.height_cm ?? '',
      weight_kg: profile?.weight_kg ?? '',
      activity_level: profile?.activity_level ?? null,
      goal: profile?.goal ?? null,
    });
    setSheet('body');
  };
  const saveBody = () =>
    run(async () => {
      const p = await profileAPI.update(toPayload(body));
      const r = await profileAPI.getTDEE();
      setProfile(p);
      setTdee(r);
      setGoals(goalsFromTDEE(r));
      if (!user?.onboarding_completed) await checkAuth();
      toast.success(t('profile.goalSaved'));
      close();
    });

  // ── Essen ──
  const openFood = () => {
    setDiet(profile?.diet_type || 'keine');
    setAllergies(profile?.allergies ?? []);
    setSheet('food');
  };
  const saveFood = () =>
    run(async () => {
      const p = await profileAPI.update({ diet_type: diet, allergies });
      setProfile(p);
      toast.success(t('profile.foodSaved'));
      close();
    });

  // ── Haushalt ──
  const createHousehold = () =>
    run(async () => {
      setHousehold(await householdAPI.create(hhName.trim()));
      setHhName('');
      toast.success(t('profile.householdCreated'));
      close();
    });
  const joinHousehold = () =>
    run(async () => {
      setHousehold(await householdAPI.join(code.trim()));
      setCode('');
      toast.success(t('profile.householdJoined'));
      close();
    });
  const leaveHousehold = async () => {
    const ok = await confirm({ title: t('profile.leave'), message: t('profile.leaveText'), confirmText: t('profile.leave') });
    if (!ok) return;
    try {
      await householdAPI.leave();
      setHousehold(null);
      toast.success(t('profile.householdLeft'));
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    }
  };
  const removeMember = async (id: number, name: string) => {
    const ok = await confirm({
      title: fmt(t('profile.removeMember'), { name }),
      message: fmt(t('profile.removeMemberText'), { name }),
      confirmText: t('week.delete'),
    });
    if (!ok) return;
    try {
      await householdAPI.removeMember(id);
      setHousehold(await householdAPI.getMine());
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    }
  };
  const renewCode = async () => {
    try {
      setHousehold(await householdAPI.regenerateCode());
      toast.success(t('profile.codeRenewed'));
    } catch (err) {
      toast.error(errorMessage(err, t('general.error')));
    }
  };
  const copyCode = async (c: string) => {
    try {
      await navigator.clipboard.writeText(c);
      toast.success(t('general.copied'));
    } catch {
      /* Zwischenablage nicht verfügbar */
    }
  };

  // ── Konto ──
  const changePassword = () =>
    run(async () => {
      await authAPI.changePassword(pw.old, pw.new);
      setPw({ old: '', new: '', show: false });
      toast.success(t('profile.passwordChanged'));
      close();
    });
  const deleteAccount = () =>
    run(async () => {
      await authAPI.deleteAccount(deletePw);
      localStorage.removeItem('macromate_goals');
      logout();
      toast.success(t('profile.deleted'));
      navigate('/', { replace: true });
    });
  const signOut = () => {
    logout();
    navigate('/', { replace: true });
  };

  const isAdmin = household && household.created_by === user?.id;
  const inviteExpired = !!household?.invite_expires_at && new Date(household.invite_expires_at) < new Date();
  const dietLabel = profile?.diet_type && profile.diet_type !== 'keine' ? t(`diet.${profile.diet_type}`) : t('diet.keine');
  const allergyLabel = profile?.allergies?.length ? profile.allergies.map((a) => t(`allergy.${a}`)).join(', ') : t('profile.none');

  const bodySummary =
    profile?.onboarding_completed &&
    [
      t(`body.gender.${profile.gender}`),
      fmt(t('profile.yearsShort'), { n: profile.age ?? 0 }),
      `${profile.height_cm} cm`,
      `${profile.weight_kg} kg`,
    ].join(' · ');

  return (
    <div className="animate-fade-in space-y-8">
      {/* ── Kopf ── */}
      <header className="flex items-center gap-4">
        <Avatar name={user?.username} size={56} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[26px] leading-tight font-semibold truncate">{user?.username}</h1>
          <p className="text-sm text-gray-500 truncate">{user?.email}</p>
        </div>
        <button className="btn-secondary h-11 px-4 text-sm shrink-0" onClick={signOut}>
          {t('profile.logout')}
        </button>
      </header>

      {/* ── Ziel ── */}
      <Section title={t('profile.goalTitle')}>
        <div className="card p-5">
          {tdee ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-[34px] leading-none font-semibold">{tdee.target_calories.toLocaleString(localeTag(locale))}</p>
                  <p className="text-sm text-gray-500 mt-1">{t('onb.perDay')}</p>
                </div>
                <button className="btn-secondary h-10 px-4 text-sm" onClick={openBody}>
                  {t('profile.goalEdit')}
                </button>
              </div>
              <dl className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-200">
                {(
                  [
                    ['macro.protein', tdee.protein_g],
                    ['macro.carbs', tdee.carbs_g],
                    ['macro.fat', tdee.fat_g],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] text-gray-500">{t(k)}</dt>
                    <dd className="text-base font-semibold mt-0.5">{Math.round(v)} g</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[13px] text-gray-500 mt-4">
                {bodySummary}
                <br />
                {profile?.activity_level && t(`body.activity.${profile.activity_level}`)} · {profile?.goal && t(`body.goal.${profile.goal}`)}
              </p>
            </>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-[15px] text-gray-500 flex-1">{t('profile.goalEmpty')}</p>
              <button className="btn-primary" onClick={openBody}>
                {t('profile.goalSet')}
              </button>
            </div>
          )}
        </div>
      </Section>

      {/* ── Essen ── */}
      <Section title={t('profile.food')}>
        <div className="card px-5">
          <Row label={t('profile.diet')} value={dietLabel} onClick={openFood} />
          <Row label={t('profile.allergiesLabel')} value={allergyLabel} onClick={openFood} last />
        </div>
      </Section>

      {/* ── Haushalt ── */}
      <Section title={t('profile.householdTitle')}>
        {household ? (
          <div className="card p-5 space-y-5">
            <div>
              <h3 className="font-display text-xl font-semibold">{household.name}</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">
                {fmt(t('profile.members'), { n: household.members.length, max: household.max_members })}
              </p>
            </div>
            <ul className="-my-1">
              {household.members.map((m, i) => (
                <li key={m.id} className="flex items-center gap-3 min-h-[52px]">
                  <Avatar name={m.username} size={36} tone={i + 1} />
                  <span className="flex-1 min-w-0 text-[15px] font-medium truncate">
                    {m.username}
                    {m.id === user?.id && <span className="text-gray-500 font-normal"> ({t('profile.you')})</span>}
                  </span>
                  {m.id === household.created_by && <span className="badge bg-gray-100 text-gray-600">{t('profile.admin')}</span>}
                  {isAdmin && m.id !== user?.id && (
                    <button className="btn-ghost h-11 px-3 text-sm text-tomato-700" onClick={() => removeMember(m.id, m.username)}>
                      {t('week.delete')}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-gray-100 p-4">
              <p className="text-[13px] font-semibold text-gray-500">{t('profile.inviteCode')}</p>
              <div className="flex items-center gap-2 mt-1">
                <code className={clsx('font-mono text-xl font-semibold tracking-[0.15em] flex-1', inviteExpired && 'line-through text-gray-500')}>
                  {household.invite_code}
                </code>
                {!inviteExpired && (
                  <button className="icon-btn" onClick={() => copyCode(household.invite_code)} aria-label={t('profile.inviteCopy')}>
                    <Copy size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 mt-1">
                <p className="text-[13px] text-gray-500">
                  {inviteExpired
                    ? t('profile.inviteExpired')
                    : household.invite_expires_at &&
                      fmt(t('profile.inviteValid'), {
                        date: new Date(household.invite_expires_at).toLocaleDateString(localeTag(locale), { day: 'numeric', month: 'short' }),
                      })}
                </p>
                {isAdmin && (
                  <button className="text-sm font-semibold text-basil-600 min-h-[44px]" onClick={renewCode}>
                    {t('profile.inviteNew')}
                  </button>
                )}
              </div>
            </div>
            <button className="text-sm font-semibold text-tomato-700 min-h-[44px]" onClick={leaveHousehold}>
              {t('profile.leave')}
            </button>
          </div>
        ) : (
          <div className="card p-5">
            <p className="text-[15px] text-gray-500">{t('profile.householdText')}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <button className="btn-primary" onClick={() => setSheet('create')}>
                {t('profile.householdCreate')}
              </button>
              <button className="btn-secondary" onClick={() => setSheet('join')}>
                {t('profile.householdJoin')}
              </button>
            </div>
          </div>
        )}
      </Section>

      {/* ── App ── */}
      <Section title={t('profile.app')}>
        <div className="card px-5">
          <div className="flex items-center justify-between gap-4 min-h-[64px] border-b border-gray-200">
            <span className="text-[15px] font-medium">{t('profile.language')}</span>
            <div className="segmented grid-cols-2 w-44">
              {LOCALE_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  className={locale === o.value ? 'segment-active' : 'segment'}
                  aria-pressed={locale === o.value}
                  onClick={() => setLocale(o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <Link to="/pricing" className="flex items-center gap-3 min-h-[60px]">
            <span className="flex-1 text-[15px] font-medium">{t('profile.pro')}</span>
            <span className="text-sm text-gray-500">{user?.is_premium ? t('profile.proActive') : t('profile.proInfo')}</span>
            <ChevronRight size={18} className="text-gray-400" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* ── Konto ── */}
      <Section title={t('profile.accountTitle')}>
        <div className="card px-5">
          <Row label={t('profile.changePassword')} onClick={() => setSheet('password')} />
          <button className="flex items-center w-full min-h-[60px] text-left text-[15px] font-medium text-tomato-700" onClick={() => setSheet('delete')}>
            {t('profile.deleteAccount')}
          </button>
        </div>
      </Section>

      {/* ── Sheets ── */}
      {sheet === 'body' && (
        <Sheet
          title={t('profile.goalTitle')}
          onClose={close}
          footer={
            <SaveButton busy={busy} disabled={!bodyValid(body)} onClick={saveBody}>
              {t('general.save')}
            </SaveButton>
          }
        >
          <div className="space-y-7">
            <AboutFields value={body} onChange={setBody} />
            <DayFields value={body} onChange={setBody} />
          </div>
        </Sheet>
      )}

      {sheet === 'food' && (
        <Sheet
          title={t('profile.food')}
          onClose={close}
          footer={
            <SaveButton busy={busy} onClick={saveFood}>
              {t('general.save')}
            </SaveButton>
          }
        >
          <fieldset>
            <legend className="input-label">{t('profile.diet')}</legend>
            <div className="flex flex-wrap gap-2">
              {DIET_OPTIONS.map((o) => (
                <button key={o.value} type="button" className={diet === o.value ? 'chip-active' : 'chip'} aria-pressed={diet === o.value} onClick={() => setDiet(o.value)}>
                  {t(`diet.${o.value}`)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="input-label">{t('profile.allergiesLabel')}</legend>
            <div className="flex flex-wrap gap-2">
              {ALLERGY_OPTIONS.map((o) => {
                const on = allergies.includes(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    className={on ? 'chip-active' : 'chip'}
                    aria-pressed={on}
                    onClick={() => setAllergies((a) => (on ? a.filter((x) => x !== o.value) : [...a, o.value]))}
                  >
                    {t(`allergy.${o.value}`)}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </Sheet>
      )}

      {sheet === 'create' && (
        <Sheet
          title={t('profile.householdCreate')}
          onClose={close}
          footer={
            <SaveButton busy={busy} disabled={!hhName.trim()} onClick={createHousehold}>
              {t('profile.householdCreate')}
            </SaveButton>
          }
        >
          <label htmlFor="hh-name" className="input-label">
            {t('profile.householdName')}
          </label>
          <input
            id="hh-name"
            className="input"
            value={hhName}
            maxLength={50}
            placeholder={t('profile.householdNamePlaceholder')}
            onChange={(e) => setHhName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && hhName.trim() && createHousehold()}
            autoFocus
          />
        </Sheet>
      )}

      {sheet === 'join' && (
        <Sheet
          title={t('profile.householdJoin')}
          onClose={close}
          footer={
            <SaveButton busy={busy} disabled={!code.trim()} onClick={joinHousehold}>
              {t('profile.householdJoin')}
            </SaveButton>
          }
        >
          <label htmlFor="hh-code" className="input-label">
            {t('profile.inviteCode')}
          </label>
          <input
            id="hh-code"
            className="input font-mono text-lg tracking-[0.15em] uppercase"
            value={code}
            maxLength={20}
            autoCapitalize="characters"
            autoComplete="off"
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === 'Enter' && code.trim() && joinHousehold()}
            autoFocus
          />
        </Sheet>
      )}

      {sheet === 'password' && (
        <Sheet
          title={t('profile.changePassword')}
          onClose={close}
          footer={
            <SaveButton busy={busy} disabled={!pw.old || pw.new.length < 8} onClick={changePassword}>
              {t('profile.changePassword')}
            </SaveButton>
          }
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="pw-old" className="input-label">
                {t('profile.oldPassword')}
              </label>
              <PasswordInput
                id="pw-old"
                value={pw.old}
                onChange={(v) => setPw({ ...pw, old: v })}
                show={pw.show}
                onToggle={() => setPw({ ...pw, show: !pw.show })}
                autoComplete="current-password"
              />
            </div>
            <div>
              <label htmlFor="pw-new" className="input-label">
                {t('profile.newPassword')}
              </label>
              <PasswordInput id="pw-new" value={pw.new} onChange={(v) => setPw({ ...pw, new: v })} show={pw.show} autoComplete="new-password" />
              <p className="text-xs text-gray-500 mt-1.5">{t('profile.passwordHint')}</p>
            </div>
          </div>
        </Sheet>
      )}

      {sheet === 'delete' && (
        <Sheet
          title={t('profile.deleteAccount')}
          onClose={close}
          footer={
            <button className="btn-primary w-full bg-tomato-600 hover:bg-tomato-700" disabled={!deletePw || busy} onClick={deleteAccount}>
              {busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {t('profile.deleteButton')}
            </button>
          }
        >
          <p className="text-[15px] text-gray-600">{t('profile.deleteText')}</p>
          <label htmlFor="pw-delete" className="input-label mt-5">
            {t('profile.deleteConfirm')}
          </label>
          <PasswordInput id="pw-delete" value={deletePw} onChange={setDeletePw} show={false} autoComplete="current-password" />
        </Sheet>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, value, onClick, last }: { label: string; value?: string; onClick: () => void; last?: boolean }) {
  return (
    <button onClick={onClick} className={clsx('flex items-center gap-3 w-full min-h-[60px] text-left', !last && 'border-b border-gray-200')}>
      <span className="text-[15px] font-medium shrink-0">{label}</span>
      <span className="flex-1 min-w-0 text-right text-sm text-gray-500 truncate">{value}</span>
      <ChevronRight size={18} className="text-gray-400 shrink-0" aria-hidden="true" />
    </button>
  );
}

function SaveButton({ busy, disabled, onClick, children }: { busy: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button className="btn-primary w-full" disabled={disabled || busy} onClick={onClick}>
      {busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
