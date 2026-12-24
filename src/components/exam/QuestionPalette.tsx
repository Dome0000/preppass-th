import * as React from 'react';
import { Flag } from 'lucide-react';
import { isQuestionAnswered } from '@/engine/scoring';
import type { Question, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';

export function QuestionPalette({
  questions,
  answers,
  flaggedIds,
  currentIndex,
  onSelect,
}: {
  questions: Question[];
  answers: Record<string, QuestionAnswer>;
  flaggedIds: string[];
  currentIndex: number;
  onSelect: (index: number) => void;
}): React.ReactElement {
  const flaggedSet = new Set(flaggedIds);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-brand-solid" />
          {STRINGS.mock.paletteAnswered}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-border bg-surface-muted" />
          {STRINGS.mock.paletteUnanswered}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Flag className="h-3 w-3 text-amber-500" />
          {STRINGS.mock.paletteFlagged}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const answered = isQuestionAnswered(q, answers[q.id]);
          const flagged = flaggedSet.has(q.id);
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`${STRINGS.common.items} ${idx + 1}${answered ? ` (${STRINGS.mock.paletteAnswered})` : ''}${flagged ? ` (${STRINGS.mock.paletteFlagged})` : ''}`}
              className={cn(
                'relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border text-sm font-semibold transition',
                isCurrent && 'ring-2 ring-brand ring-offset-2 ring-offset-surface',
                answered
                  ? 'border-brand-solid bg-brand-solid text-white'
                  : 'border-border bg-surface-muted/70 text-ink hover:border-brand/60',
              )}
            >
              {idx + 1}
              {flagged ? (
                <Flag
                  className="absolute right-1 top-1 h-3 w-3 fill-amber-400 text-amber-500"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
