import * as React from 'react';
import { CheckCircle2, Maximize2, XCircle } from 'lucide-react';
import { Badge, Dialog, DialogContent, DialogTrigger } from '@/components/ui';
import { sanitizeSvg } from '@/lib/sanitize';
import type { ComplexMcqQuestion, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';
import { RichText } from './RichText';

export function ComplexMcqView({
  question,
  answer,
  showFeedback = false,
  disabled = false,
  onChange,
}: {
  question: ComplexMcqQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  onChange: (answer: QuestionAnswer) => void;
}): React.ReactElement {
  const choicesMap = answer?.kind === 'complex' ? answer.choices : {};
  const answeredCount = question.statements.filter((st) => Boolean(choicesMap[st.id])).length;

  const matchedCount = showFeedback
    ? question.statements.filter((st) => choicesMap[st.id] === st.answer).length
    : 0;

  const safeSvg = React.useMemo(
    () => (question.figureSvg ? sanitizeSvg(question.figureSvg) : null),
    [question.figureSvg],
  );

  const handleSelect = (statementId: string, val: 'yes' | 'no') => {
    if (disabled) return;
    onChange({
      kind: 'complex',
      choices: {
        ...choicesMap,
        [statementId]: val,
      },
    });
  };

  const handleRadioKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    statementId: string,
    currentOpt: 'yes' | 'no',
  ) => {
    if (
      e.key !== 'ArrowLeft' &&
      e.key !== 'ArrowRight' &&
      e.key !== 'ArrowUp' &&
      e.key !== 'ArrowDown'
    ) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const nextOpt: 'yes' | 'no' = currentOpt === 'yes' ? 'no' : 'yes';
    handleSelect(statementId, nextOpt);
    const group = e.currentTarget.closest('[role="radiogroup"]');
    const targetBtn = group?.querySelector<HTMLButtonElement>(`[data-opt="${nextOpt}"]`);
    targetBtn?.focus();
  };

  return (
    <div className="space-y-4">
      <div className="reading-prose font-medium text-ink">
        <RichText text={question.stem} />
      </div>

      {safeSvg ? (
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-border bg-white p-4 text-center transition hover:border-brand dark:bg-slate-100"
              aria-label={question.figureAltTh ?? STRINGS.practice.zoomImage}
            >
              <div
                className="max-w-full overflow-x-auto"
                role="img"
                aria-label={question.figureAltTh ?? STRINGS.practice.zoomImage}
                dangerouslySetInnerHTML={{ __html: safeSvg }}
              />
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 group-hover:bg-brand-soft group-hover:text-brand">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                {STRINGS.practice.zoomImage}
              </span>
            </button>
          </DialogTrigger>
          <DialogContent
            title={question.figureAltTh ?? STRINGS.practice.zoomImage}
            className="max-w-2xl"
          >
            <div
              className="flex justify-center rounded-xl bg-white p-4"
              dangerouslySetInnerHTML={{ __html: safeSvg }}
            />
          </DialogContent>
        </Dialog>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand/20 bg-brand-soft/35 px-3.5 py-2.5 text-xs text-ink">
        <span>{STRINGS.complexMcq.instruction}</span>
        <Badge variant="brand">{STRINGS.complexMcq.answeredProgress(answeredCount)}</Badge>
      </div>

      <div className="space-y-3">
        {question.statements.map((st, idx) => {
          const selected = choicesMap[st.id];
          const isStCorrect = showFeedback && selected === st.answer;
          const isStWrong = showFeedback && selected !== st.answer;

          return (
            <div
              key={st.id}
              className={cn(
                'flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between',
                !showFeedback && 'border-border bg-surface',
                isStCorrect &&
                  'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/35',
                isStWrong &&
                  'border-rose-400 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/35',
              )}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-xs font-bold text-brand">
                    {st.id || idx + 1}
                  </span>
                  <div className="text-sm text-ink sm:text-base">
                    <RichText text={st.text} />
                  </div>
                </div>

                {showFeedback ? (
                  <div className="flex items-center gap-1.5 pl-8 text-xs font-semibold">
                    {isStCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    )}
                    <span className="text-ink-muted">
                      {STRINGS.complexMcq.correctKeyPrefix}:{' '}
                      <strong className="text-ink">
                        {st.answer === 'yes' ? STRINGS.complexMcq.yes : STRINGS.complexMcq.no}
                      </strong>
                    </span>
                  </div>
                ) : null}
              </div>

              <div
                role="radiogroup"
                aria-label={`${STRINGS.complexMcq.statementHeader} ${st.id || idx + 1}`}
                className="flex shrink-0 gap-2"
              >
                {(['yes', 'no'] as const).map((opt) => {
                  const isSelected = selected === opt;
                  const label = opt === 'yes' ? STRINGS.complexMcq.yes : STRINGS.complexMcq.no;
                  const isKeyOpt = showFeedback && st.answer === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      data-opt={opt}
                      aria-checked={isSelected}
                      tabIndex={isSelected || (!selected && opt === 'yes') ? 0 : -1}
                      disabled={disabled}
                      onClick={() => handleSelect(st.id, opt)}
                      onKeyDown={(e) => handleRadioKeyDown(e, st.id, opt)}
                      className={cn(
                        'min-h-[44px] min-w-[80px] rounded-xl border px-4 py-2 text-sm font-semibold transition',
                        !showFeedback &&
                          !isSelected &&
                          'border-border bg-paper text-ink-muted hover:border-brand/60 hover:text-ink',
                        !showFeedback &&
                          isSelected &&
                          'border-brand-solid bg-brand-solid text-white shadow-sm',
                        showFeedback && isKeyOpt && 'border-emerald-700 bg-emerald-700 text-white',
                        showFeedback &&
                          isSelected &&
                          !isKeyOpt &&
                          'border-rose-700 bg-rose-700 text-white',
                        showFeedback &&
                          !isSelected &&
                          !isKeyOpt &&
                          'border-border bg-surface text-ink-muted opacity-70',
                      )}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {showFeedback ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/60 px-4 py-3 text-sm">
          <span className="font-semibold text-ink">
            {STRINGS.complexMcq.matchedSummary(matchedCount)}
          </span>
          <Badge
            variant={matchedCount === 3 ? 'success' : matchedCount === 2 ? 'warning' : 'danger'}
          >
            {matchedCount === 3
              ? STRINGS.complexMcq.creditFull
              : matchedCount === 2
                ? STRINGS.complexMcq.creditHalf
                : STRINGS.complexMcq.creditZero}
          </Badge>
        </div>
      ) : null}
    </div>
  );
}
