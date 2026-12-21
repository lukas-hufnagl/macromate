/**
 * Gemeinsamer Rahmen für Anmelden und Registrieren:
 * Logo oben, Titel, eine ruhige Karte – sonst nichts.
 */
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './ui/NavIcons';
import { useI18nStore } from '../stores/i18nStore';

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export default function AuthShell({ title, subtitle, children, footer }: Props) {
  const { t } = useI18nStore();
  return (
    <div className="min-h-dvh bg-sage flex flex-col">
      <header className="px-5 sm:px-8 pt-6">
        <Link to="/" className="inline-flex items-center gap-2.5 min-h-[44px]" aria-label={t('auth.backHome')}>
          <Logo size={30} />
          <span className="font-display text-lg font-semibold tracking-tight">MacroMate</span>
        </Link>
      </header>

      <main className="flex-1 flex items-start sm:items-center justify-center px-5 py-10">
        <div className="w-full max-w-[400px] animate-fade-in">
          <h1 className="font-display text-[32px] leading-tight font-semibold tracking-tight">{title}</h1>
          <p className="text-[15px] text-gray-500 mt-2 mb-7">{subtitle}</p>
          <div className="card p-5 sm:p-6">{children}</div>
          <div className="mt-6 text-center text-[15px] text-gray-500">{footer}</div>
        </div>
      </main>
    </div>
  );
}

/** Passwortfeld mit Anzeigen-Schalter (44px Tippfläche). */
export function PasswordInput({
  id,
  value,
  onChange,
  show,
  onToggle,
  autoComplete,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggle?: () => void;
  autoComplete: string;
  placeholder?: string;
}) {
  const { t } = useI18nStore();
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? 'text' : 'password'}
        className={onToggle ? 'input pr-14' : 'input'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
      />
      {onToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-1 top-1/2 -translate-y-1/2 h-11 px-3 text-[13px] font-semibold text-basil-600 rounded-lg hover:bg-gray-100"
          aria-label={show ? t('auth.hidePassword') : t('auth.showPassword')}
          aria-controls={id}
        >
          {show ? t('auth.hide') : t('auth.show')}
        </button>
      )}
    </div>
  );
}
