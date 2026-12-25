import * as React from 'react';
import { CheckCircle2, Maximize2, X, XCircle } from 'lucide-react';
import { Button, Dialog, DialogContent, DialogTrigger } from '@/components/ui';
import { sanitizeSvg } from '@/lib/sanitize';
import type { NumericInputQuestion, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn, formatTcasSixBox, parseTcasNumericInput } from '@/lib/utils';
import { RichText } from './RichText';

export function NumericInputView({
  question,
  answer,
  showFeedback = false,
  disabled = false,
  onChange,
}: {
  question: NumericInputQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  onChange: (answer: QuestionAnswer) => void;
}): React.ReactElement {
  const minVal = question.minValue ?? 0;
  const maxVal = question.maxValue ?? 9999.99;
  const maxDec = question.decimalPlaces ?? 2;
  const tolerance = question.tolerance ?? 0.005;

  const raw = answer?.kind === 'numeric' ? answer.raw : '';
  const parsed = parseTcasNumericInput(raw, minVal, maxVal, maxDec);
  const currentVal = answer?.kind === 'numeric' ? answer.value : null;
  const sixBox = formatTcasSixBox(parsed.value ?? currentVal);
  const correctSixBox = formatTcasSixBox(question.answerValue);

  const isCorrect =
    showFeedback &&
    currentVal !== null &&
    Math.abs(currentVal - question.answerValue) <= tolerance + 1e-9;

  const safeSvg = React.useMemo(
    () => (question.figureSvg ? sanitizeSvg(question.figureSvg) : null),
    [question.figureSvg],
  );

  const handleInputChange = (nextRaw: string) => {
    if (disabled) return;
    const nextParsed = parseTcasNumericInput(nextRaw, minVal, maxVal, maxDec);
    onChange({
      kind: 'numeric',
      raw: nextRaw,
      value: nextParsed.value,
    });
  };

  const errorMessage =
    parsed.errorKey === 'invalid'
      ? STRINGS.numericInput.errorInvalid
      : parsed.errorKey === 'outOfRange'
        ? STRINGS.numericInput.errorOutOfRange
        : parsed.errorKey === 'tooManyDecimals'
          ? STRINGS.numericInput.errorTooManyDecimals
          : null;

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

      <div className="rounded-2xl border border-border bg-surface-muted/40 p-4 space-y-4">
        <div className="space-y-2">
          <label
            htmlFor={`numeric-input-${question.id}`}
            className="block text-xs font-semibold text-ink-muted"
          >
            {STRINGS.numericInput.label}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <input
                id={`numeric-input-${question.id}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                disabled={disabled}
                value={raw}
                placeholder={STRINGS.numericInput.placeholder}
                onChange={(e) => handleInputChange(e.target.value)}
                aria-invalid={Boolean(errorMessage)}
                className={cn(
                  'min-h-[48px] w-full rounded-xl border bg-paper px-4 pr-12 font-mono text-lg font-semibold text-ink transition',
                  errorMessage
                    ? 'border-rose-500 ring-1 ring-rose-500'
                    : showFeedback
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30'
                        : 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/30'
                      : 'border-border focus:border-brand',
                )}
              />
              {!disabled && raw.length > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={STRINGS.common.clear}
                  onClick={() => handleInputChange('')}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] p-2"
                >
                  <X className="h-4 w-4" />
                </Button>
              ) : null}
            </div>
            {question.unitTh ? (
              <span className="text-sm font-medium text-ink">{question.unitTh}</span>
            ) : null}
          </div>

          {errorMessage ? (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {errorMessage}
            </p>
          ) : (
            <p className="text-xs text-ink-muted">{STRINGS.numericInput.formatHint}</p>
          )}
        </div>

        {/* TCAS 6-box grid-in answer sheet preview */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-ink-muted">
            {STRINGS.numericInput.sixBoxTitle}
          </p>
          <div
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface p-2.5"
            aria-label={`${STRINGS.numericInput.gridCodeLabel} ${sixBox.formatted}`}
          >
            {sixBox.intDigits.map((d, i) => (
              <span
                key={`int-${i}`}
                className="flex h-10 w-8 items-center justify-center rounded-lg border border-border bg-paper font-mono text-base font-bold text-ink sm:h-11 sm:w-9"
              >
                {d || '·'}
              </span>
            ))}
            <span className="px-0.5 font-mono text-xl font-black text-brand">.</span>
            {sixBox.decDigits.map((d, i) => (
              <span
                key={`dec-${i}`}
                className="flex h-10 w-8 items-center justify-center rounded-lg border border-brand/30 bg-brand-soft/40 font-mono text-base font-bold text-brand sm:h-11 sm:w-9"
              >
                {d || '·'}
              </span>
            ))}
          </div>
        </div>

        {/* Feedback comparison */}
        {showFeedback ? (
          <div
            className={cn(
              'flex flex-col gap-2 rounded-xl border p-3.5 text-sm sm:flex-row sm:items-center sm:justify-between',
              isCorrect
                ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-100',
            )}
          >
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span>
                {STRINGS.numericInput.yourAnswer}:{' '}
                <strong className="font-mono">
                  {currentVal !== null ? raw.trim() : STRINGS.numericInput.notAnswered}
                </strong>
              </span>
            </div>
            <div>
              {STRINGS.numericInput.correctAnswer}:{' '}
              <strong className="font-mono">
                {question.answerValue}
                {question.unitTh ? ` ${question.unitTh}` : ''}
              </strong>{' '}
              <span className="font-mono text-xs opacity-80">({correctSixBox.formatted})</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
