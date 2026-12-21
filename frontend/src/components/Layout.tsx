/**
 * MacroMate – Layout
 * Handy: 4 Tabs unten (Heute, Woche, Einkauf, Rezepte), Profil über den Avatar oben.
 * Desktop: schlanke Seitenleiste mit denselben 4 Punkten.
 */

import { Outlet, NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { useAuthStore } from '../stores/authStore';
import { useI18nStore } from '../stores/i18nStore';
import { TodayIcon, WeekIcon, ShopIcon, RecipesIcon, Logo } from './ui/NavIcons';
import Avatar from './Avatar';

export default function Layout() {
  const user = useAuthStore((s) => s.user);
  const t = useI18nStore((s) => s.t);

  const items = [
    { to: '/today', label: t('nav.today'), Icon: TodayIcon },
    { to: '/week', label: t('nav.week'), Icon: WeekIcon },
    { to: '/shopping', label: t('nav.shopping'), Icon: ShopIcon },
    { to: '/recipes', label: t('nav.recipes'), Icon: RecipesIcon },
  ];

  return (
    <div className="min-h-screen bg-sage">
      {/* ── Desktop: Seitenleiste ── */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-[232px] flex-col bg-white border-r border-gray-200 z-30">
        <div className="flex items-center gap-2.5 h-20 px-6">
          <Logo size={30} />
          <span className="font-display text-xl font-bold tracking-tight text-ink">MacroMate</span>
        </div>
        <nav aria-label={t('nav.main')} className="flex-1 px-3 space-y-1">
          {items.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 h-12 px-3 rounded-xl text-[15px] transition-colors',
                  isActive ? 'bg-basil-100 text-basil-600 font-semibold' : 'text-gray-600 font-medium hover:bg-gray-100 hover:text-ink'
                )
              }
            >
              <Icon size={22} />
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            clsx('flex items-center gap-3 m-3 p-3 rounded-xl transition-colors', isActive ? 'bg-basil-100' : 'hover:bg-gray-100')
          }
        >
          <Avatar name={user?.username} size={36} />
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-ink truncate">{user?.username}</span>
            <span className="block text-xs text-gray-500">{t('nav.profile')}</span>
          </span>
        </NavLink>
      </aside>

      {/* ── Inhalt ── */}
      <main className="lg:pl-[232px]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-6 lg:pt-10 pb-32 lg:pb-12">
          <Outlet />
        </div>
      </main>

      {/* ── Handy: Tabs unten ── */}
      <nav
        aria-label={t('nav.main')}
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-gray-200 safe-area-pb"
      >
        <div className="grid grid-cols-4 max-w-lg mx-auto pt-2 pb-2">
          {items.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex flex-col items-center gap-1 text-xs min-h-[56px]',
                  isActive ? 'text-basil-600 font-semibold' : 'text-gray-500 font-medium'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={clsx(
                      'flex items-center justify-center w-[60px] h-8 rounded-full transition-colors',
                      isActive && 'bg-basil-100'
                    )}
                  >
                    <Icon size={22} strokeWidth={isActive ? 2 : 1.7} />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
