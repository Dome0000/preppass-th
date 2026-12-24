import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Check, GraduationCap, Target } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import { getAllBlueprints } from '@/data/registry';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, getExamAccentClasses } from '@/lib/utils';

export default function OnboardingPage(): React.ReactElement {
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const pushToast = useAppStore((s) => s.pushToast);

  const blueprints = React.useMemo(() => getAllBlueprints(), []);
  const [selectedExams, setSelectedExams] = React.useState<string[]>(profile.targetExams);
  const [examDate, setExamDate] = React.useState<string>(profile.examDate);
  const [dailyGoal, setDailyGoal] = React.useState<number>(profile.dailyGoal);
  const [targetScores, setTargetScores] = React.useState<Record<string, number>>(
    profile.targetScores,
  );

  const toggleExam = (exam: string) => {
    setSelectedExams((prev) =>
      prev.includes(exam) ? prev.filter((e) => e !== exam) : [...prev, exam],
    );
  };

  const handleSave = async () => {
    if (selectedExams.length === 0) {
      pushToast(STRINGS.onboarding.selectAtLeastOne, 'warning');
      return;
    }
    await updateProfile({
      onboardingDone: true,
      targetExams: selectedExams,
      examDate,
      dailyGoal,
      targetScores,
    });
    navigate('/', { replace: true });
  };

  const handleSkip = async () => {
    await updateProfile({ onboardingDone: true });
    navigate('/', { replace: true });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-solid text-white shadow-md">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">{STRINGS.onboarding.title}</h1>
        <p className="mt-2 text-sm text-ink-muted">{STRINGS.onboarding.subtitle}</p>
      </div>

      <div className="space-y-5">
        {/* Step 1: Exams */}
        <Card>
          <h2 className="mb-3 text-base font-bold text-ink">{STRINGS.onboarding.stepExams}</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {blueprints.map((bp) => {
              const selected = selectedExams.includes(bp.exam);
              const accent = getExamAccentClasses(bp.accentToken);
              return (
                <button
                  key={bp.exam}
                  type="button"
                  onClick={() => toggleExam(bp.exam)}
                  aria-pressed={selected}
                  className={cn(
                    'flex min-h-[60px] items-center justify-between gap-3 rounded-xl border p-3 text-left transition',
                    selected
                      ? 'border-brand bg-brand-soft/50 ring-1 ring-brand'
                      : 'border-border bg-surface hover:bg-surface-muted/50',
                  )}
                >
                  <div>
                    <Badge examAccent={bp.accentToken}>{bp.code}</Badge>
                    <p className="mt-1 text-sm font-semibold text-ink">{bp.titleTh}</p>
                  </div>
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                      selected
                        ? 'border-brand-solid bg-brand-solid text-white'
                        : cn('border-border bg-surface', accent.text),
                    )}
                  >
                    {selected ? <Check className="h-3.5 w-3.5" /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Step 2: Exam Date */}
        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            {STRINGS.onboarding.stepDate}
          </h2>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            aria-label={STRINGS.onboarding.stepDate}
            className="min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink sm:max-w-xs"
          />
        </Card>

        {/* Step 3: Daily Goal & Score Targets */}
        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
            <Target className="h-4 w-4 shrink-0 text-brand" />
            {STRINGS.onboarding.stepGoal}
          </h2>

          <label className="block text-sm font-medium text-ink">
            {STRINGS.onboarding.dailyGoalLabel}:{' '}
            <span className="font-bold text-brand">
              {dailyGoal} {STRINGS.common.items}
            </span>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="mt-1 min-h-[44px] w-full cursor-pointer accent-brand"
            />
          </label>

          {selectedExams.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {blueprints
                .filter((bp) => selectedExams.includes(bp.exam))
                .map((bp) => (
                  <label key={bp.exam} className="block text-xs font-medium text-ink-muted">
                    {STRINGS.onboarding.targetScoreLabel} {bp.code} (
                    {STRINGS.onboarding.targetScoreMaxPrefix} {bp.maxScore})
                    <input
                      type="number"
                      min={0}
                      max={bp.maxScore}
                      value={targetScores[bp.exam] ?? Math.round(bp.maxScore * 0.7)}
                      onChange={(e) =>
                        setTargetScores((prev) => ({
                          ...prev,
                          [bp.exam]: Math.min(bp.maxScore, Math.max(0, Number(e.target.value))),
                        }))
                      }
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                    />
                  </label>
                ))}
            </div>
          ) : null}
        </Card>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="ghost" onClick={() => void handleSkip()}>
            {STRINGS.onboarding.skipCta}
          </Button>
          <Button size="lg" onClick={() => void handleSave()}>
            {STRINGS.onboarding.completeCta}
          </Button>
        </div>
      </div>
    </div>
  );
}
