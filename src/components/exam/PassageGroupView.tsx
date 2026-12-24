import * as React from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import type { PassageGroupQuestion, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { sanitizeSvg } from '@/lib/sanitize';
import { McqChoices } from './McqView';
import { RichText } from './RichText';

export function PassageGroupView({
  question,
  answer,
  showFeedback,
  disabled,
  groupLabel,
  onChange,
}: {
  question: PassageGroupQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  groupLabel?: string;
  onChange: (answer: QuestionAnswer) => void;
}): React.ReactElement {
  const [mobileOpen, setMobileOpen] = React.useState(true);
  const subAnswers = answer?.kind === 'passage' ? answer.subAnswers : {};

  const handleSubSelect = (subId: string, choiceId: string) => {
    onChange({
      kind: 'passage',
      subAnswers: {
        ...subAnswers,
        [subId]: choiceId,
      },
    });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      {/* Left pane (sticky on desktop, collapsible on mobile) */}
      <div className="rounded-2xl border border-border bg-surface-muted/50 p-4 lg:sticky lg:top-20 lg:max-h-[72vh] lg:overflow-y-auto">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-semibold text-ink">
            <FileText className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span>{question.stimulus.title ?? STRINGS.common.questionTypes['passage-group']}</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls={`passage-body-${question.id}`}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-brand hover:bg-brand-soft lg:hidden"
          >
            {mobileOpen ? STRINGS.practice.passageToggleHide : STRINGS.practice.passageToggleShow}
            {mobileOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div
          id={`passage-body-${question.id}`}
          className={mobileOpen ? 'mt-3 block' : 'mt-3 hidden lg:block'}
        >
          <div className="reading-prose text-ink">
            <RichText text={question.stimulus.body} />
          </div>
          {question.stimulus.svg ? (
            <div
              className="mt-3 overflow-x-auto rounded-xl bg-white p-3"
              dangerouslySetInnerHTML={{ __html: sanitizeSvg(question.stimulus.svg) }}
            />
          ) : null}
        </div>
      </div>

      {/* Right pane: sub-questions */}
      <div className="space-y-6">
        {question.subQuestions.map((sub, idx) => (
          <div key={sub.id} className="min-w-0 rounded-2xl border border-border bg-surface p-4">
            <p className="mb-3 text-sm font-semibold text-ink sm:text-base">
              <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-soft text-xs font-bold text-brand">
                {idx + 1}
              </span>
              <RichText text={sub.stem} />
            </p>
            <McqChoices
              choices={sub.choices}
              selectedId={subAnswers[sub.id]}
              correctId={sub.answer}
              showFeedback={showFeedback}
              disabled={disabled}
              groupLabel={`${groupLabel ?? STRINGS.a11y.choicesGroup} (${idx + 1})`}
              onSelect={(cid) => handleSubSelect(sub.id, cid)}
            />
            {showFeedback ? (
              <div className="mt-3 rounded-xl bg-surface-muted/70 p-3 text-xs text-ink">
                <p className="font-semibold text-brand">{STRINGS.practice.explanationTitle}</p>
                <p className="mt-1 leading-relaxed">
                  <RichText text={sub.explanation.summary} />
                </p>
                {Object.keys(sub.explanation.distractors).length > 0 ? (
                  <div className="mt-2 border-t border-border pt-2">
                    <p className="mb-1 text-xs font-semibold text-ink-muted">
                      {STRINGS.practice.distractorAnalysisTitle}
                    </p>
                    <ul className="space-y-1 leading-relaxed">
                      {Object.entries(sub.explanation.distractors).map(([key, val]) => (
                        <li key={key}>
                          <span className="font-bold text-brand">{key}:</span>{' '}
                          <RichText text={val} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
