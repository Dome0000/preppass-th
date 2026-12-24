import * as React from 'react';
import { Maximize2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui';
import type { FigureMcqQuestion, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { sanitizeSvg } from '@/lib/sanitize';
import { McqChoices } from './McqView';
import { RichText } from './RichText';

export function FigureMcqView({
  question,
  answer,
  showFeedback,
  disabled,
  onChange,
  showShortcutHints,
  groupLabel,
}: {
  question: FigureMcqQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  onChange: (answer: QuestionAnswer) => void;
  showShortcutHints?: boolean;
  groupLabel?: string;
}): React.ReactElement {
  const selectedId = answer?.kind === 'single' ? answer.choiceId : undefined;
  const safeSvg = React.useMemo(() => sanitizeSvg(question.figureSvg), [question.figureSvg]);

  return (
    <div className="space-y-4">
      <div className="reading-prose font-medium text-ink">
        <RichText text={question.stem} />
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-border bg-white p-4 text-center transition hover:border-brand dark:bg-slate-100"
            aria-label={question.figureAltTh}
          >
            <div
              className="max-w-full overflow-x-auto"
              role="img"
              aria-label={question.figureAltTh}
              dangerouslySetInnerHTML={{ __html: safeSvg }}
            />
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 group-hover:bg-brand-soft group-hover:text-brand">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              {STRINGS.practice.zoomImage}
            </span>
          </button>
        </DialogTrigger>
        <DialogContent title={question.figureAltTh} className="max-w-2xl">
          <div
            className="flex justify-center rounded-xl bg-white p-4"
            dangerouslySetInnerHTML={{ __html: safeSvg }}
          />
        </DialogContent>
      </Dialog>

      <McqChoices
        choices={question.choices}
        selectedId={selectedId}
        correctId={question.answer}
        showFeedback={showFeedback}
        disabled={disabled}
        showShortcutHints={showShortcutHints}
        groupLabel={groupLabel}
        onSelect={(choiceId) => onChange({ kind: 'single', choiceId })}
      />
    </div>
  );
}
