/**
 * MacroMate – Anmelden
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import AuthShell, { PasswordInput } from '../components/AuthShell';

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useI18nStore();
  const { login, isLoading } = useAuthStore();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(form);
      navigate('/today');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('auth.loginFailed'));
    }
  };

  return (
    <AuthShell
      title={t('auth.loginTitle')}
      subtitle={t('auth.loginSubtitle')}
      footer={
        <>
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="font-semibold text-basil-600 hover:underline">
            {t('auth.toRegister')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="input-label">
            {t('auth.username')}
          </label>
          <input
            id="username"
            type="text"
            className="input"
            placeholder={t('auth.usernamePlaceholder')}
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            autoComplete="username"
            autoCapitalize="none"
            required
            autoFocus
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
            autoComplete="current-password"
          />
        </div>
        <button type="submit" disabled={isLoading} className="btn-primary w-full mt-2">
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              {t('auth.loggingIn')}
            </>
          ) : (
            t('auth.login')
          )}
        </button>
      </form>
    </AuthShell>
  );
}
