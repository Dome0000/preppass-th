import { create } from 'zustand';
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from './defaults';
import type { UserProfile, UserSettings } from './schema';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'info' | 'success' | 'warning' | 'error';
}

interface AppStoreState {
  hydrated: boolean;
  profile: UserProfile;
  settings: UserSettings;
  toasts: ToastItem[];
  hydrate: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  updateSettings: (patch: Partial<UserSettings>) => Promise<void>;
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

export const THEME_STORAGE_KEY = 'preppass-theme';
export const FONT_SIZE_STORAGE_KEY = 'preppass-font-size';

export function applyThemeToDocument(theme: UserSettings['theme']): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark = theme === 'dark' || (theme === 'system' && prefersDark);
  root.classList.toggle('dark', useDark);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private mode; theme still applies for this session.
  }
}

export function applyFontSizeToDocument(fontSize: UserSettings['fontSize']): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-font-size', fontSize);
  try {
    window.localStorage.setItem(FONT_SIZE_STORAGE_KEY, fontSize);
  } catch {
    // Storage can be unavailable in private mode; font size still applies for this session.
  }
}

export const useAppStore = create<AppStoreState>((set, get) => ({
  hydrated: false,
  profile: DEFAULT_PROFILE,
  settings: DEFAULT_SETTINGS,
  toasts: [],

  hydrate: async () => {
    const { getOrCreateProfile, getOrCreateSettings } = await import('./db');
    const [profile, settings] = await Promise.all([getOrCreateProfile(), getOrCreateSettings()]);
    applyThemeToDocument(settings.theme);
    applyFontSizeToDocument(settings.fontSize);
    set({ hydrated: true, profile, settings });
  },

  updateProfile: async (patch) => {
    const next: UserProfile = { ...get().profile, ...patch, id: 'default' };
    const { db } = await import('./db');
    await db.profile.put(next);
    set({ profile: next });
  },

  updateSettings: async (patch) => {
    const next: UserSettings = { ...get().settings, ...patch, id: 'default' };
    const { db } = await import('./db');
    await db.settings.put(next);
    applyThemeToDocument(next.theme);
    applyFontSizeToDocument(next.fontSize);
    set({ settings: next });
  },

  pushToast: (message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts, { id, message, tone }] }));
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        get().dismissToast(id);
      }, 3600);
    }
  },

  dismissToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },
}));
