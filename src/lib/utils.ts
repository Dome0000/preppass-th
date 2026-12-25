import { clsx, type ClassValue } from 'clsx';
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

export interface ParsedNumericInput {
  value: number | null;
  errorKey?: 'invalid' | 'outOfRange' | 'tooManyDecimals';
}

/**
 * Parses a TCAS A-Level numeric-input string (0.00–9999.99, up to 2 decimal places).
 * Accepts leading zeros (e.g. "0012.50") and ignores surrounding spaces.
 */
export function parseTcasNumericInput(
  raw: string,
  minValue = 0,
  maxValue = 9999.99,
  maxDecimalPlaces = 2,
): ParsedNumericInput {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) return { value: null };
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(trimmed)) {
    return { value: null, errorKey: 'invalid' };
  }
  const dotIdx = trimmed.indexOf('.');
  if (dotIdx !== -1 && trimmed.length - dotIdx - 1 > maxDecimalPlaces) {
    return { value: null, errorKey: 'tooManyDecimals' };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { value: null, errorKey: 'invalid' };
  }
  if (num < minValue - 1e-9 || num > maxValue + 1e-9) {
    return { value: null, errorKey: 'outOfRange' };
  }
  return { value: num };
}

/** Formats a numeric value into the TCAS 6-box grid-in layout: [X][X][X][X] . [X][X] */
export function formatTcasSixBox(value: number | null): {
  intDigits: string[];
  decDigits: string[];
  formatted: string;
} {
  if (value === null || !Number.isFinite(value) || value < 0 || value > 9999.99) {
    return {
      intDigits: ['', '', '', ''],
      decDigits: ['', ''],
      formatted: '----.--',
    };
  }
  const fixed = value.toFixed(2);
  const [intPartRaw, decPartRaw = '00'] = fixed.split('.');
  const paddedInt = intPartRaw.padStart(4, '0').slice(-4);
  const paddedDec = decPartRaw.padEnd(2, '0').slice(0, 2);
  return {
    intDigits: paddedInt.split(''),
    decDigits: paddedDec.split(''),
    formatted: `${paddedInt}.${paddedDec}`,
  };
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
    case 'indigo':
      return {
        badge:
          'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800',
        border: 'border-l-indigo-600 dark:border-l-indigo-400',
        bar: 'bg-indigo-600 dark:bg-indigo-400',
        text: 'text-indigo-700 dark:text-indigo-300',
      };
    case 'emerald':
      return {
        badge:
          'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
        border: 'border-l-emerald-600 dark:border-l-emerald-400',
        bar: 'bg-emerald-600 dark:bg-emerald-400',
        text: 'text-emerald-700 dark:text-emerald-300',
      };
    case 'cyan':
      return {
        badge:
          'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-200 dark:border-cyan-800',
        border: 'border-l-cyan-600 dark:border-l-cyan-400',
        bar: 'bg-cyan-600 dark:bg-cyan-400',
        text: 'text-cyan-700 dark:text-cyan-300',
      };
    case 'orange':
      return {
        badge:
          'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-800',
        border: 'border-l-orange-600 dark:border-l-orange-400',
        bar: 'bg-orange-600 dark:bg-orange-400',
        text: 'text-orange-700 dark:text-orange-300',
      };
    case 'fuchsia':
      return {
        badge:
          'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-200 dark:border-fuchsia-800',
        border: 'border-l-fuchsia-600 dark:border-l-fuchsia-400',
        bar: 'bg-fuchsia-600 dark:bg-fuchsia-400',
        text: 'text-fuchsia-700 dark:text-fuchsia-300',
      };
    case 'sky':
      return {
        badge:
          'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
        border: 'border-l-sky-600 dark:border-l-sky-400',
        bar: 'bg-sky-600 dark:bg-sky-400',
        text: 'text-sky-700 dark:text-sky-300',
      };
    case 'slate':
      return {
        badge:
          'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-600',
        border: 'border-l-slate-600 dark:border-l-slate-400',
        bar: 'bg-slate-600 dark:bg-slate-400',
        text: 'text-slate-700 dark:text-slate-300',
      };
  }
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
