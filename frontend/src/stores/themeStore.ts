/**
 * Theme Store
 * Das neue Design ist vorerst nur hell. Der Store bleibt, damit alte
 * Komponenten weiter funktionieren und ein Dunkelmodus später leicht
 * zurückkommen kann.
 */
import { create } from 'zustand';

interface ThemeState {
  mode: 'light';
  resolved: 'light';
  setMode: (mode: string) => void;
  init: () => void;
}

export const useThemeStore = create<ThemeState>(() => ({
  mode: 'light',
  resolved: 'light',
  setMode: () => {},
  init: () => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('macromate-theme');
  },
}));
