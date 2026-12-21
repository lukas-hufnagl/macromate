/**
 * MacroMate – Startseite
 * Kurz und ehrlich: was die App macht, wie sie aussieht, was als Nächstes kommt.
 * Keine erfundenen Bewertungen oder Nutzerzahlen.
 */
import { Link } from 'react-router-dom';
import { Logo, RecipesIcon, ShopIcon, TodayIcon, WeekIcon } from '../components/ui/NavIcons';
import { useI18nStore } from '../stores/i18nStore';
import { LOCALE_OPTIONS } from '../i18n/translations';

const FEATURES = [
  { id: 'today', Icon: TodayIcon, tile: 'bg-tile-clay text-tile-ink-clay' },
  { id: 'week', Icon: WeekIcon, tile: 'bg-tile-sage text-tile-ink-sage' },
  { id: 'shop', Icon: ShopIcon, tile: 'bg-tile-butter text-tile-ink-butter' },
  { id: 'recipes', Icon: RecipesIcon, tile: 'bg-tile-sky text-tile-ink-sky' },
] as const;

export default function LandingPage() {
  const { t, locale, setLocale } = useI18nStore();

  return (
    <div className="min-h-dvh bg-sage text-ink">
      {/* ── Kopfzeile ── */}
      <header className="max-w-5xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <Logo size={30} />
          <span className="font-display text-lg font-semibold tracking-tight">MacroMate</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/login" className="btn-ghost h-11 px-3 sm:px-4">
            {t('landing.login')}
          </Link>
          <Link to="/register" className="btn-primary h-11 min-h-0 px-4 hidden sm:inline-flex">
            {t('landing.cta')}
          </Link>
        </nav>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-8 sm:pt-16 pb-16 sm:pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-3">{t('landing.eyebrow')}</p>
            <h1 className="font-display text-[40px] sm:text-[56px] leading-[1.02] font-semibold tracking-[-0.02em]">{t('landing.title')}</h1>
            <p className="text-[17px] sm:text-lg text-gray-500 mt-5 max-w-xl leading-relaxed">{t('landing.text')}</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link to="/register" className="btn-primary px-7">
                {t('landing.cta')}
              </Link>
              <Link to="/login" className="btn-secondary px-7">
                {t('landing.secondary')}
              </Link>
            </div>
            <p className="text-[13px] text-gray-500 mt-4">{t('landing.note')}</p>
          </div>

          {/* Beispielkarte im echten App-Stil */}
          <figure className="relative" aria-label={t('landing.demo.label')}>
            <div className="card p-5 sm:p-6 space-y-4 shadow-[0_24px_48px_-24px_rgba(22,32,27,0.25)]">
              <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.02em] uppercase text-tomato-700">
                <span className="w-2 h-2 rounded-full bg-tomato-500" aria-hidden="true" />
                {t('landing.demo.slot')}
              </p>
              <div>
                <p className="font-display text-[26px] leading-tight font-semibold">{t('landing.demo.name')}</p>
                <p className="text-sm text-gray-500 mt-1.5">{t('landing.demo.meta')}</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-xl">
                <span className="text-tomato-700 shrink-0">
                  <ShopIcon size={20} />
                </span>
                <p className="text-sm flex-1 min-w-0 truncate">{t('landing.demo.ingredients')}</p>
              </div>
              <div className="flex gap-3" aria-hidden="true">
                <span className="btn-primary flex-1 pointer-events-none">{t('today.openRecipe')}</span>
                <span className="btn-secondary pointer-events-none">{t('today.replanShort')}</span>
              </div>
            </div>
            <div className="card px-5 py-4 mt-3 mx-4 sm:mx-6 flex items-center gap-4 opacity-90">
              <span className="w-[84px] text-[13px] text-gray-500 shrink-0">{t('landing.demo.later')}</span>
              <span className="text-[15px] font-medium">{t('landing.demo.laterName')}</span>
            </div>
            <figcaption className="sr-only">{t('landing.demo.label')}</figcaption>
          </figure>
        </section>

        {/* ── Vier Bereiche ── */}
        <section className="bg-white border-y border-line">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <h2 className="font-display text-[28px] sm:text-[36px] leading-tight font-semibold tracking-tight max-w-xl">{t('landing.howTitle')}</h2>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mt-10">
              {FEATURES.map(({ id, Icon, tile }) => (
                <li key={id} className="flex gap-4">
                  <span className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center shrink-0 ${tile}`}>
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{t(`landing.f.${id}`)}</h3>
                    <p className="text-[15px] text-gray-500 mt-1 leading-relaxed">{t(`landing.f.${id}Text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Als Nächstes ── */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="rounded-3xl bg-basil-600 text-white p-7 sm:p-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-basil-200">{t('landing.soonEyebrow')}</p>
            <h2 className="font-display text-[28px] sm:text-[36px] leading-tight font-semibold tracking-tight mt-2 text-white">{t('landing.soonTitle')}</h2>
            <p className="text-[16px] text-basil-100 mt-3 max-w-xl leading-relaxed">{t('landing.soonText')}</p>
          </div>
        </section>

        {/* ── Abschluss ── */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-20 text-center">
          <h2 className="font-display text-[28px] sm:text-[36px] leading-tight font-semibold tracking-tight">{t('landing.ctaTitle')}</h2>
          <Link to="/register" className="btn-primary px-8 mt-6">
            {t('landing.cta')}
          </Link>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between gap-4 text-[13px] text-gray-500">
          <span>
            © {new Date().getFullYear()} {t('landing.footer')}
          </span>
          <div className="flex gap-1">
            {LOCALE_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => setLocale(o.value)}
                className={locale === o.value ? 'h-11 px-3 font-semibold text-ink' : 'h-11 px-3 hover:text-ink'}
                aria-pressed={locale === o.value}
              >
                {o.value.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
