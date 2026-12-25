import * as React from 'react';
import { Lightbulb } from 'lucide-react';
import type { Question, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { ComplexMcqView } from './ComplexMcqView';
import { FigureMcqView } from './FigureMcqView';
import { LinkageView } from './LinkageView';
import { McqChoices } from './McqView';
import { NumericInputView } from './NumericInputView';
import { PassageGroupView } from './PassageGroupView';
import { RichText } from './RichText';
import { WeightedSjtView } from './WeightedSjtView';

export function QuestionRenderer({
  question,
  answer,
  showFeedback = false,
  disabled = false,
  showShortcutHints = false,
  groupLabel,
  onChange,
}: {
  question: Question;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  showShortcutHints?: boolean;
  groupLabel?: string;
  onChange: (answer: QuestionAnswer) => void;
}): React.ReactElement {
  return (
    <div className="space-y-5">
      {question.type === 'mcq' ? (
        <div className="space-y-4">
          <div className="reading-prose font-medium text-ink">
            <RichText text={question.stem} />
          </div>
          <McqChoices
            choices={question.choices}
            selectedId={answer?.kind === 'single' ? answer.choiceId : undefined}
            correctId={question.answer}
            showFeedback={showFeedback}
            disabled={disabled}
            showShortcutHints={showShortcutHints}
            groupLabel={groupLabel}
            onSelect={(choiceId) => onChange({ kind: 'single', choiceId })}
          />
        </div>
      ) : null}

      {question.type === 'figure-mcq' ? (
        <FigureMcqView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          showShortcutHints={showShortcutHints}
          groupLabel={groupLabel}
          onChange={onChange}
        />
      ) : null}

      {question.type === 'weighted-sjt' ? (
        <WeightedSjtView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          showShortcutHints={showShortcutHints}
          groupLabel={groupLabel}
          onChange={onChange}
        />
      ) : null}

      {question.type === 'passage-group' ? (
        <PassageGroupView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          groupLabel={groupLabel}
          onChange={onChange}
        />
      ) : null}

      {question.type === 'linkage' ? (
        <LinkageView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          onChange={onChange}
        />
      ) : null}

      {question.type === 'numeric-input' ? (
        <NumericInputView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          onChange={onChange}
        />
      ) : null}

      {question.type === 'complex-mcq' ? (
        <ComplexMcqView
          question={question}
          answer={answer}
          showFeedback={showFeedback}
          disabled={disabled}
          onChange={onChange}
        />
      ) : null}

      {showFeedback ? (
        <div className="rounded-2xl border border-brand/25 bg-brand-soft/35 p-4 text-sm text-ink">
          <h3 className="font-semibold text-brand">{STRINGS.practice.explanationTitle}</h3>
          <p className="mt-1.5 leading-relaxed">
            <RichText text={question.explanation.summary} />
          </p>

          {Object.keys(question.explanation.distractors).length > 0 ? (
            <div className="mt-3 border-t border-border pt-3">
              <p className="mb-1.5 text-xs font-semibold text-ink-muted">
                {STRINGS.practice.distractorAnalysisTitle}
              </p>
              <ul className="space-y-1 text-xs leading-relaxed">
                {Object.entries(question.explanation.distractors).map(([key, val]) => (
                  <li key={key}>
                    <span className="font-bold text-brand">{key}:</span> <RichText text={val} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {question.tips.length > 0 ? (
            <div className="mt-3 border-t border-border pt-3">
              <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                {STRINGS.practice.tipsTitle}
              </p>
              <ul className="list-disc space-y-0.5 pl-4 text-xs text-ink-muted">
                {question.tips.map((tip, i) => (
                  <li key={i}>
                    <RichText text={tip} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
