import * as React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { Choice } from '@/lib/schema';
import { sanitizeSvg } from '@/lib/sanitize';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';
import { RichText } from './RichText';

export interface McqChoicesProps {
  choices: Choice[];
  selectedId?: string;
  correctId?: string;
  showFeedback?: boolean;
  disabled?: boolean;
  onSelect: (choiceId: string) => void;
  showShortcutHints?: boolean;
  groupLabel?: string;
}

export function McqChoices({
  choices,
  selectedId,
  correctId,
  showFeedback = false,
  disabled = false,
  onSelect,
  showShortcutHints = false,
  groupLabel,
}: McqChoicesProps): React.ReactElement {
  return (
    <div
      role="radiogroup"
      aria-label={groupLabel ?? STRINGS.a11y.choicesGroup}
      className="space-y-2.5"
    >
      {choices.map((choice, index) => {
        const isSelected = selectedId === choice.id;
        const isCorrect = showFeedback && correctId === choice.id;
        const isWrongSelected = showFeedback && isSelected && correctId !== choice.id;

        return (
          <button
            key={choice.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(choice.id)}
            className={cn(
              'flex min-h-[48px] w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all',
              !showFeedback &&
                !isSelected &&
                'border-border bg-surface hover:border-brand/50 hover:bg-surface-muted/50',
              !showFeedback && isSelected && 'border-brand bg-brand-soft/60 ring-1 ring-brand',
              isCorrect &&
                'border-emerald-500 bg-emerald-50/80 dark:border-emerald-500 dark:bg-emerald-950/40',
              isWrongSelected &&
                'border-rose-500 bg-rose-50/80 dark:border-rose-500 dark:bg-rose-950/40',
              showFeedback &&
                !isCorrect &&
                !isWrongSelected &&
                'border-border bg-surface opacity-75',
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold',
                isSelected && !showFeedback
                  ? 'border-brand-solid bg-brand-solid text-white'
                  : isCorrect
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : isWrongSelected
                      ? 'border-rose-700 bg-rose-700 text-white'
                      : 'border-border bg-surface-muted text-ink-muted',
              )}
            >
              {choice.id}
            </span>

            <div className="min-w-0 flex-1">
              {choice.text ? (
                <div className="text-sm text-ink sm:text-base">
                  <RichText text={choice.text} />
                </div>
              ) : null}
              {choice.svg ? (
                <div
                  className="mt-1.5 inline-block max-w-full rounded-lg border border-border bg-white p-2 dark:bg-slate-100"
                  role="img"
                  aria-label={choice.svgAltTh ?? choice.id}
                  dangerouslySetInnerHTML={{ __html: sanitizeSvg(choice.svg) }}
                />
              ) : null}
            </div>

            {showShortcutHints && !showFeedback ? (
              <kbd className="hidden rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs font-medium text-ink-muted sm:inline-block">
                {index + 1}
              </kbd>
            ) : null}
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : null}
            {isWrongSelected ? (
              <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
