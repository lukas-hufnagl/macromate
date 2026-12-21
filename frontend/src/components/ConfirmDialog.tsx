/**
 * ConfirmDialog – Bestätigung als ruhiger Dialog (statt window.confirm).
 */
import { useState, useCallback, useEffect, createContext, useContext, type ReactNode } from 'react';
import { useI18nStore } from '../stores/i18nStore';
import clsx from 'clsx';

interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  icon?: ReactNode;
}

interface ConfirmContextType {
  confirm: (options?: ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextType>({
  confirm: () => Promise.resolve(false),
});

export const useConfirm = () => useContext(ConfirmContext);

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({});
  const [resolver, setResolver] = useState<((value: boolean) => void) | null>(null);
  const t = useI18nStore((s) => s.t);

  const confirm = useCallback((opts: ConfirmOptions = {}) => {
    setOptions(opts);
    setOpen(true);
    return new Promise<boolean>((resolve) => {
      setResolver(() => resolve);
    });
  }, []);

  const handleConfirm = () => {
    resolver?.(true);
    setOpen(false);
    setResolver(null);
  };

  const handleCancel = () => {
    resolver?.(false);
    setOpen(false);
    setResolver(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCancel();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const variant = options.variant || 'danger';

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}

      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/40 animate-fade-in" onClick={handleCancel} aria-hidden="true" />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-text"
            className="relative w-full max-w-sm rounded-3xl bg-white p-6 animate-sheet-up"
          >
            <h2 id="confirm-title" className="font-display text-xl font-semibold">
              {options.title || t('confirm.delete')}
            </h2>
            <p id="confirm-text" className="text-[15px] text-gray-600 mt-2">
              {options.message || t('confirm.deleteMessage')}
            </p>
            <div className="flex gap-3 mt-6">
              <button onClick={handleCancel} className="btn-secondary flex-1">
                {options.cancelText || t('confirm.cancel')}
              </button>
              <button
                onClick={handleConfirm}
                autoFocus
                className={clsx(
                  'flex-1 inline-flex items-center justify-center min-h-[48px] px-4 rounded-xl text-[15px] font-semibold text-white transition-colors',
                  variant === 'danger' ? 'bg-tomato-600 hover:bg-tomato-700' : 'bg-basil-600 hover:bg-basil-700'
                )}
              >
                {options.confirmText || t('confirm.yes')}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}
