import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Check, GraduationCap, Sparkles, Target } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import { getAllBlueprints } from '@/data/registry';
import { DEFAULT_PROFILE } from '@/lib/defaults';
import type { ExamCategory } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, getExamAccentClasses } from '@/lib/utils';

const CATEGORY_ORDER: ExamCategory[] = ['tgat', 'tpat', 'alevel'];

const EXAM_PRESETS: Array<{ id: string; label: string; exams: string[] }> = [
  {
    id: 'med',
    label: STRINGS.onboarding.presetMed,
    exams: [
      'tpat1',
      'alevel-math1',
      'alevel-eng',
      'alevel-chem',
      'alevel-bio',
      'alevel-thai',
      'alevel-soc',
    ],
  },
  {
    id: 'stem',
    label: STRINGS.onboarding.presetStem,
    exams: ['tgat1', 'tgat2', 'tgat3', 'alevel-math1', 'alevel-eng', 'alevel-chem', 'alevel-sci'],
  },
  {
    id: 'arts',
    label: STRINGS.onboarding.presetArts,
    exams: ['tgat1', 'tgat2', 'tgat3', 'alevel-eng', 'alevel-thai', 'alevel-soc'],
  },
];

export default function OnboardingPage(): React.ReactElement {
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const pushToast = useAppStore((s) => s.pushToast);

  const blueprints = React.useMemo(() => getAllBlueprints(), []);
  const availableExamIds = React.useMemo(
    () => new Set(blueprints.map((b) => b.exam)),
    [blueprints],
  );
  const [selectedExams, setSelectedExams] = React.useState<string[]>(profile.targetExams);
  const [examDate, setExamDate] = React.useState<string>(profile.examDate);
  const [alevelExamDate, setAlevelExamDate] = React.useState<string>(
    profile.alevelExamDate ?? DEFAULT_PROFILE.alevelExamDate ?? '2027-03-14',
  );
  const [dailyGoal, setDailyGoal] = React.useState<number>(profile.dailyGoal);
  const [targetScores, setTargetScores] = React.useState<Record<string, number>>(
    profile.targetScores,
  );

  const toggleExam = (exam: string) => {
    setSelectedExams((prev) =>
      prev.includes(exam) ? prev.filter((e) => e !== exam) : [...prev, exam],
    );
  };

  const applyPreset = (exams: string[]) => {
    const valid = exams.filter((e) => availableExamIds.has(e));
    if (valid.length > 0) setSelectedExams(valid);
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
      alevelExamDate,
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
        {/* Step 1: Exams grouped by category + quick presets */}
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-ink">{STRINGS.onboarding.stepExams}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              {STRINGS.onboarding.presetsLabel}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {EXAM_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.exams)}
                  className="min-h-[44px] rounded-xl border border-brand/30 bg-brand-soft/40 px-3 text-xs font-semibold text-brand transition hover:bg-brand-soft"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {CATEGORY_ORDER.map((category) => {
              const group = blueprints.filter((bp) => bp.category === category);
              if (group.length === 0) return null;
              return (
                <div key={category} className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    {STRINGS.categories[category]}
                  </h3>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {group.map((bp) => {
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
                          <div className="min-w-0">
                            <Badge examAccent={bp.accentToken}>{bp.code}</Badge>
                            <p className="mt-1 truncate text-sm font-semibold text-ink">
                              {bp.titleTh}
                            </p>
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
                </div>
              );
            })}
          </div>
        </Card>

        {/* Step 2: Dual Exam Dates */}
        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            {STRINGS.onboarding.stepDate}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-ink-muted">
              {STRINGS.onboarding.tgatDateLabel}
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                aria-label={STRINGS.onboarding.tgatDateLabel}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
              />
            </label>
            <label className="block text-xs font-semibold text-ink-muted">
              {STRINGS.onboarding.alevelDateLabel}
              <input
                type="date"
                value={alevelExamDate}
                onChange={(e) => setAlevelExamDate(e.target.value)}
                aria-label={STRINGS.onboarding.alevelDateLabel}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
              />
            </label>
          </div>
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
