import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-brand-solid text-white hover:bg-brand-solid-hover shadow-sm': variant === 'primary',
            'bg-brand-soft text-brand hover:bg-brand-soft/80': variant === 'secondary',
            'border border-border bg-surface text-ink hover:bg-surface-muted':
              variant === 'outline',
            'text-ink-muted hover:bg-surface-muted hover:text-ink': variant === 'ghost',
            'bg-rose-700 text-white hover:bg-rose-800': variant === 'danger',
          },
          {
            'min-h-[44px] px-3 py-2 text-sm': size === 'sm',
            'min-h-[44px] px-4 py-2.5 text-sm': size === 'md',
            'min-h-[48px] px-6 py-3 text-base': size === 'lg',
            'min-h-[44px] min-w-[44px] p-2': size === 'icon',
          },
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';
