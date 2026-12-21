/**
 * MacroMate – Registrieren
 * Die Passwortregeln entsprechen denen im Backend (schemas/user.py).
 */
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import clsx from 'clsx';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import AuthShell, { PasswordInput } from '../components/AuthShell';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { t } = useI18nStore();
  const { register, isLoading } = useAuthStore();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });

  const checks = useMemo(() => {
    const p = form.password;
    return [
      { id: 'length', ok: p.length >= 8 && new TextEncoder().encode(p).length <= 72 },
      { id: 'upper', ok: /\p{Lu}/u.test(p) },
      { id: 'number', ok: /[0-9]/.test(p) },
      { id: 'match', ok: p.length > 0 && p === form.confirm },
    ];
  }, [form.password, form.confirm]);

  const valid = form.username.trim().length >= 3 && /\S+@\S+\.\S+/.test(form.email) && checks.every((c) => c.ok);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    try {
      await register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      navigate('/today');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('auth.registerFailed'));
    }
  };

  return (
    <AuthShell
      title={t('auth.registerTitle')}
      subtitle={t('auth.registerSubtitle')}
      footer={
        <>
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-semibold text-basil-600 hover:underline">
            {t('auth.toLogin')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="username" className="input-label">
            {t('auth.username')}
          </label>
          <input
            id="username"
            type="text"
            className="input"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            autoComplete="username"
            autoCapitalize="none"
            aria-describedby="username-hint"
            minLength={3}
            maxLength={50}
            required
            autoFocus
          />
          <p id="username-hint" className="text-xs text-gray-500 mt-1.5">
            {t('auth.usernameHint')}
          </p>
        </div>
        <div>
          <label htmlFor="email" className="input-label">
            {t('auth.email')}
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            className="input"
            placeholder={t('auth.emailPlaceholder')}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="input-label">
            {t('auth.password')}
          </label>
          <PasswordInput
            id="password"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            show={show}
            onToggle={() => setShow((s) => !s)}
            autoComplete="new-password"
          />
        </div>
        <div>
          <label htmlFor="confirm" className="input-label">
            {t('auth.confirmPassword')}
          </label>
          <PasswordInput
            id="confirm"
            value={form.confirm}
            onChange={(v) => setForm({ ...form, confirm: v })}
            show={show}
            autoComplete="new-password"
          />
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-1" aria-label={t('auth.rules')}>
          {checks.map((c) => (
            <li key={c.id} className={clsx('flex items-center gap-1.5 text-[13px]', c.ok ? 'text-basil-600' : 'text-gray-500')}>
              <span
                className={clsx(
                  'w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0',
                  c.ok ? 'bg-basil-600 text-white' : 'border border-gray-300',
                )}
                aria-hidden="true"
              >
                {c.ok && <Check size={11} strokeWidth={3} />}
              </span>
              {t(`auth.rule.${c.id}`)}
              <span className="sr-only">{c.ok ? '✓' : ''}</span>
            </li>
          ))}
        </ul>

        <button type="submit" disabled={isLoading || !valid} className="btn-primary w-full mt-2">
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              {t('auth.creating')}
            </>
          ) : (
            t('auth.register')
          )}
        </button>
      </form>
    </AuthShell>
  );
}
