import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useI18nStore } from '../stores/i18nStore';

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Bottom-Sheet am Handy, zentrierter Dialog am Desktop.
 * Escape schließt, Fokus springt hinein und beim Schließen zurück.
 */
export default function Sheet({ title, onClose, children, footer }: Props) {
  const t = useI18nStore((s) => s.t);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-ink/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative w-full sm:max-w-lg max-h-[90vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl animate-sheet-up focus:outline-none"
      >
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
          <h2 id={titleId} className="font-display text-2xl font-semibold leading-tight">
            {title}
          </h2>
          <button onClick={onClose} className="icon-btn shrink-0 -mr-1" aria-label={t('general.close')}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-5">{children}</div>
        {footer && <div className="px-5 py-4 border-t border-gray-200 safe-area-pb">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
