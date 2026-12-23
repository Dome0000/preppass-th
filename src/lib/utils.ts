import { clsx, type ClassValue } from 'clsx';
import DOMPurify from 'dompurify';
import { twMerge } from 'tailwind-merge';
import type { AccentToken } from './schema';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatDurationClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function formatThaiDate(isoDate: string): string {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysUntil(isoDate: string): number | null {
  if (!isoDate) return null;
  const target = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - today.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

/** Abramowitz & Stegun approximation for standard normal CDF */
export function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

export function computeEstimatedTScore(
  score: number,
  mean: number,
  sd: number,
): { tScore: number; percentile: number } {
  if (sd <= 0) {
    return { tScore: 50, percentile: 50 };
  }
  const z = (score - mean) / sd;
  const tScore = Math.max(0, Math.min(100, Number((50 + 10 * z).toFixed(2))));
  const percentile = Math.max(1, Math.min(99, Math.round(normalCdf(z) * 100)));
  return { tScore, percentile };
}

export function sanitizeSvg(svg: string): string {
  return DOMPurify.sanitize(svg, {
    USE_PROFILES: { svg: true, svgFilters: true },
    FORBID_TAGS: ['script', 'foreignObject'],
    FORBID_ATTR: ['onload', 'onerror', 'onclick'],
  });
}

export function getExamAccentClasses(token: AccentToken): {
  badge: string;
  border: string;
  bar: string;
  text: string;
} {
  switch (token) {
    case 'blue':
      return {
        badge:
          'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800',
        border: 'border-l-blue-600 dark:border-l-blue-400',
        bar: 'bg-blue-600 dark:bg-blue-400',
        text: 'text-blue-700 dark:text-blue-300',
      };
    case 'violet':
      return {
        badge:
          'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800',
        border: 'border-l-violet-600 dark:border-l-violet-400',
        bar: 'bg-violet-600 dark:bg-violet-400',
        text: 'text-violet-700 dark:text-violet-300',
      };
    case 'teal':
      return {
        badge:
          'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800',
        border: 'border-l-teal-600 dark:border-l-teal-400',
        bar: 'bg-teal-600 dark:bg-teal-400',
        text: 'text-teal-700 dark:text-teal-300',
      };
    case 'rose':
      return {
        badge:
          'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800',
        border: 'border-l-rose-600 dark:border-l-rose-400',
        bar: 'bg-rose-600 dark:bg-rose-400',
        text: 'text-rose-700 dark:text-rose-300',
      };
    case 'amber':
      return {
        badge:
          'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
        border: 'border-l-amber-600 dark:border-l-amber-400',
        bar: 'bg-amber-600 dark:bg-amber-400',
        text: 'text-amber-700 dark:text-amber-300',
      };
  }
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
