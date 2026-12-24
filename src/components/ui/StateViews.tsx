import * as React from 'react';
import { AlertCircle, Inbox, Info, Loader2, X } from 'lucide-react';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Button } from './Button';

export function LoadingState({
  label = STRINGS.common.loading,
  className,
}: {
  label?: string;
  className?: string;
}): React.ReactElement {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-12 text-ink-muted',
        className,
      )}
    >
      <Loader2 className="h-7 w-7 animate-spin text-brand" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({
  title = STRINGS.common.emptyTitle,
  description,
  action,
  icon,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-ink-muted">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-1 max-w-md text-sm text-ink-muted">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = STRINGS.common.errorTitle,
  message = STRINGS.common.errorGeneric,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}): React.ReactElement {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/60 p-8 text-center dark:border-rose-900 dark:bg-rose-950/30"
    >
      <AlertCircle className="mb-3 h-8 w-8 text-rose-600 dark:text-rose-400" />
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      <p className="mt-1 max-w-md text-sm text-ink-muted">{message}</p>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-4">
          {STRINGS.common.retry}
        </Button>
      ) : null}
    </div>
  );
}

export function DisclaimerBanner({ compact = false }: { compact?: boolean }): React.ReactElement {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-border bg-surface-muted/70 px-3 py-2 text-xs text-ink-muted">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
      <p>{compact ? STRINGS.app.disclaimerShort : STRINGS.app.disclaimer}</p>
    </div>
  );
}

export function ToastContainer(): React.ReactElement | null {
  const toasts = useAppStore((s) => s.toasts);
  const dismiss = useAppStore((s) => s.dismissToast);
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 flex-col gap-2 md:bottom-6 md:left-auto md:right-6 md:translate-x-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg',
            {
              'border-border bg-surface text-ink': !toast.tone || toast.tone === 'info',
              'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100':
                toast.tone === 'success',
              'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100':
                toast.tone === 'warning',
              'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-100':
                toast.tone === 'error',
            },
          )}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            aria-label={STRINGS.common.close}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md opacity-80 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
