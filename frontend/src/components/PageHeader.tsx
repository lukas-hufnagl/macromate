import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import Avatar from './Avatar';

interface Props {
  eyebrow?: ReactNode;
  title: string;
  actions?: ReactNode;
}

/** Kopfbereich jeder App-Seite: kleine Zeile oben, großer Titel, Aktionen rechts. */
export default function PageHeader({ eyebrow, title, actions }: Props) {
  const user = useAuthStore((s) => s.user);
  const t = useI18nStore((s) => s.t);
  return (
    <header className="flex items-end justify-between gap-3 mb-5">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {actions}
        <Link
          to="/profile"
          aria-label={t('nav.profile')}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full"
        >
          <Avatar name={user?.username} size={36} />
        </Link>
      </div>
    </header>
  );
}
