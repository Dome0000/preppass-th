import * as React from 'react';
import * as RadixProgress from '@radix-ui/react-progress';
import { cn } from '@/lib/utils';

export function ProgressBar({
  value,
  max = 100,
  barClassName,
  className,
  label,
}: {
  value: number;
  max?: number;
  barClassName?: string;
  className?: string;
  label?: string;
}): React.ReactElement {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <RadixProgress.Root
      value={pct}
      aria-label={label}
      className={cn(
        'relative h-2.5 w-full overflow-hidden rounded-full bg-surface-muted',
        className,
      )}
    >
      <RadixProgress.Indicator
        className={cn(
          'h-full rounded-full bg-brand-solid transition-transform duration-300',
          barClassName,
        )}
        style={{ transform: `translateX(-${100 - pct}%)` }}
      />
    </RadixProgress.Root>
  );
}
