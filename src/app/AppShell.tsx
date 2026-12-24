import * as React from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Home,
  Moon,
  RotateCcw,
  Sun,
  Target,
  User,
} from 'lucide-react';
import { DisclaimerBanner, ToastContainer } from '@/components/ui';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const MOBILE_TABS = [
  { to: '/', label: STRINGS.nav.dashboard, icon: Home, exact: true },
  { to: '/learn', label: STRINGS.nav.learn, icon: BookOpen },
  { to: '/practice', label: STRINGS.nav.practice, icon: Target },
  { to: '/mock', label: STRINGS.nav.mock, icon: ClipboardCheck },
  { to: '/settings', label: STRINGS.nav.settings, icon: User },
];

const DESKTOP_NAV = [
  { to: '/', label: STRINGS.nav.dashboard, icon: Home, exact: true },
  { to: '/learn', label: STRINGS.nav.learn, icon: BookOpen },
  { to: '/practice', label: STRINGS.nav.practice, icon: Target },
  { to: '/mock', label: STRINGS.nav.mock, icon: ClipboardCheck },
  { to: '/review', label: STRINGS.nav.review, icon: RotateCcw },
  { to: '/settings', label: STRINGS.nav.settings, icon: User },
];

export function AppShell(): React.ReactElement {
  const location = useLocation();
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);

  const isFocusRoute =
    location.pathname.startsWith('/mock/run/') || location.pathname.startsWith('/onboarding');

  const prefersDark =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isEffectiveDark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);

  const toggleTheme = () => {
    const currentlyDark =
      settings.theme === 'dark' ||
      (settings.theme === 'system' &&
        typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark'));
    const next = currentlyDark ? 'light' : 'dark';
    void updateSettings({ theme: next });
  };

  if (isFocusRoute) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-solid focus:px-4 focus:py-2 focus:text-white"
        >
          {STRINGS.app.skipToContent}
        </a>
        <main id="main-content" tabIndex={-1} className="min-h-screen focus:outline-none">
          <Outlet />
        </main>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-solid focus:px-4 focus:py-2 focus:text-white"
      >
        {STRINGS.app.skipToContent}
      </a>

      {/* Desktop Left Sidebar */}
      <aside
        aria-label={STRINGS.a11y.sidebarLandmark}
        className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface lg:flex"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Link to="/" className="flex min-h-[44px] items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-solid text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-base font-bold leading-tight text-ink">
                {STRINGS.app.name}
              </span>
              <span className="block text-xs text-ink-muted">{STRINGS.app.examLine}</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={STRINGS.a11y.toggleTheme}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            {isEffectiveDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label={STRINGS.a11y.sidebarNav}>
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-brand-soft text-brand'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-border p-3">
          <DisclaimerBanner compact />
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-surface/95 px-4 py-2 backdrop-blur lg:hidden">
        <Link to="/" className="flex min-h-[44px] items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-solid text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="text-base font-bold text-ink">{STRINGS.app.name}</span>
        </Link>
        <div className="flex items-center gap-1.5">
          <Link
            to="/review"
            className={cn(
              'inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-xs font-medium',
              location.pathname.startsWith('/review')
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-border bg-surface text-ink-muted hover:text-ink',
            )}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{STRINGS.nav.review}</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={STRINGS.a11y.toggleTheme}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            {isEffectiveDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl px-4 pb-24 pt-5 focus:outline-none sm:px-6 lg:pl-[17.5rem] lg:pr-8 lg:pb-12 lg:pt-8"
      >
        <Outlet />
        <footer className="mt-10 border-t border-border pt-4 lg:hidden">
          <DisclaimerBanner compact />
        </footer>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label={STRINGS.a11y.mobileNav}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_TABS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-medium transition-colors',
                    isActive ? 'text-brand' : 'text-ink-muted hover:text-ink',
                  )
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <ToastContainer />
    </div>
  );
}
