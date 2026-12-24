import * as React from 'react';
import { Award, CheckSquare, Square } from 'lucide-react';
import { Badge } from '@/components/ui';
import type { QuestionAnswer, WeightedSjtQuestion } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';
import { RichText } from './RichText';

export function WeightedSjtView({
  question,
  answer,
  showFeedback,
  disabled,
  onChange,
  showShortcutHints,
  groupLabel,
}: {
  question: WeightedSjtQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  onChange: (answer: QuestionAnswer) => void;
  showShortcutHints?: boolean;
  groupLabel?: string;
}): React.ReactElement {
  const isMulti = Boolean(question.multiSelect);
  const selectedSingle = answer?.kind === 'single' ? answer.choiceId : undefined;
  const selectedMulti = answer?.kind === 'multi' ? answer.choiceIds : [];
  const multiCorrectCount = question.correctChoiceIds?.length ?? 0;
  const perCorrectPoints =
    isMulti && multiCorrectCount > 0
      ? Number((question.maxWeight / multiCorrectCount).toFixed(2))
      : 0;
  const perWrongPenalty =
    isMulti && question.choices.length > 0
      ? Number((question.maxWeight / question.choices.length).toFixed(2))
      : 0;

  const handleClick = (choiceId: string) => {
    if (disabled) return;
    if (isMulti) {
      const exists = selectedMulti.includes(choiceId);
      const next = exists
        ? selectedMulti.filter((id) => id !== choiceId)
        : [...selectedMulti, choiceId];
      onChange({ kind: 'multi', choiceIds: next });
    } else {
      onChange({ kind: 'single', choiceId });
    }
  };

  return (
    <div className="space-y-4">
      <div className="reading-prose font-medium text-ink">
        <RichText text={question.stem} />
      </div>

      {isMulti ? (
        <Badge variant="brand">
          {STRINGS.practice.multiSelectHint}
          {multiCorrectCount > 0
            ? ` (${STRINGS.practice.multiSelectPerCorrect} +${perCorrectPoints} / ${STRINGS.practice.multiSelectPerWrong} -${perWrongPenalty})`
            : ''}
        </Badge>
      ) : null}

      <div
        className="space-y-2.5"
        role={isMulti ? 'group' : 'radiogroup'}
        aria-label={groupLabel ?? STRINGS.a11y.choicesGroup}
      >
        {question.choices.map((choice, index) => {
          const isSelected = isMulti
            ? selectedMulti.includes(choice.id)
            : selectedSingle === choice.id;
          const weight = question.weights[choice.id] ?? 0;
          const weightPct =
            question.maxWeight > 0 ? Math.round((weight / question.maxWeight) * 100) : 0;
          const isBest = choice.id === question.bestChoiceId;
          const isMultiCorrect = isMulti && question.correctChoiceIds?.includes(choice.id);

          return (
            <button
              key={choice.id}
              type="button"
              disabled={disabled}
              aria-checked={isSelected}
              role={isMulti ? 'checkbox' : 'radio'}
              onClick={() => handleClick(choice.id)}
              className={cn(
                'flex min-h-[48px] w-full flex-col gap-2 rounded-xl border p-3.5 text-left transition-all',
                !showFeedback &&
                  !isSelected &&
                  'border-border bg-surface hover:border-brand/50 hover:bg-surface-muted/50',
                !showFeedback && isSelected && 'border-brand bg-brand-soft/60 ring-1 ring-brand',
                showFeedback &&
                  (isBest || isMultiCorrect) &&
                  'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/35',
                showFeedback &&
                  isSelected &&
                  !isBest &&
                  !isMultiCorrect &&
                  'border-amber-500 bg-amber-50/70 dark:bg-amber-950/35',
                showFeedback &&
                  !isSelected &&
                  !isBest &&
                  !isMultiCorrect &&
                  'border-border bg-surface opacity-80',
              )}
            >
              <div className="flex w-full items-start gap-3">
                {isMulti ? (
                  isSelected ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" />
                  )
                ) : (
                  <span
                    className={cn(
                      'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold',
                      isSelected
                        ? 'border-brand-solid bg-brand-solid text-white'
                        : 'border-border bg-surface-muted text-ink-muted',
                    )}
                  >
                    {choice.id}
                  </span>
                )}

                <div className="min-w-0 flex-1 text-sm text-ink sm:text-base">
                  <RichText text={choice.text ?? ''} />
                </div>

                {showShortcutHints && !showFeedback ? (
                  <kbd className="hidden rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs font-medium text-ink-muted sm:inline-block">
                    {index + 1}
                  </kbd>
                ) : null}
              </div>

              {showFeedback ? (
                <div className="flex flex-wrap items-center gap-2 pl-10 text-xs">
                  <span className="font-semibold text-ink">
                    {STRINGS.practice.weightLabel}: {weight} / {question.maxWeight} ({weightPct}%)
                  </span>
                  {isBest && !isMulti ? (
                    <Badge variant="success">
                      <Award className="h-3 w-3" />
                      {STRINGS.practice.bestAnswerBadge}
                    </Badge>
                  ) : null}
                  {isMultiCorrect ? <Badge variant="success">+{perCorrectPoints}</Badge> : null}
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={cn(
                        'h-full rounded-full',
                        weightPct >= 90
                          ? 'bg-emerald-500'
                          : weightPct >= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-400',
                      )}
                      style={{ width: `${weightPct}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
