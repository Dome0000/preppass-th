import { create } from 'zustand';
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  db,
  getOrCreateProfile,
  getOrCreateSettings,
} from './db';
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

export function applyThemeToDocument(theme: UserSettings['theme']): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark = theme === 'dark' || (theme === 'system' && prefersDark);
  root.classList.toggle('dark', useDark);
}

export function applyFontSizeToDocument(fontSize: UserSettings['fontSize']): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-font-size', fontSize);
}

export const useAppStore = create<AppStoreState>((set, get) => ({
  hydrated: false,
  profile: DEFAULT_PROFILE,
  settings: DEFAULT_SETTINGS,
  toasts: [],

  hydrate: async () => {
    const [profile, settings] = await Promise.all([getOrCreateProfile(), getOrCreateSettings()]);
    applyThemeToDocument(settings.theme);
    applyFontSizeToDocument(settings.fontSize);
    set({ hydrated: true, profile, settings });
  },

  updateProfile: async (patch) => {
    const next: UserProfile = { ...get().profile, ...patch, id: 'default' };
    await db.profile.put(next);
    set({ profile: next });
  },

  updateSettings: async (patch) => {
    const next: UserSettings = { ...get().settings, ...patch, id: 'default' };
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
