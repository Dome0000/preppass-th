import * as React from 'react';
import type { AccentToken } from '@/lib/schema';
import { cn, getExamAccentClasses } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'brand' | 'success' | 'warning' | 'danger';
  examAccent?: AccentToken;
}

export function Badge({
  className,
  variant = 'default',
  examAccent,
  ...props
}: BadgeProps): React.ReactElement {
  const accentStyle = examAccent ? getExamAccentClasses(examAccent).badge : undefined;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        accentStyle ?? {
          'border-border bg-surface-muted text-ink-muted': variant === 'default',
          'border-brand/20 bg-brand-soft text-brand': variant === 'brand',
          'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200':
            variant === 'success',
          'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200':
            variant === 'warning',
          'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200':
            variant === 'danger',
        },
        className,
      )}
      {...props}
    />
  );
}
