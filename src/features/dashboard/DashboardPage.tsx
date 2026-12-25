import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  TrendingDown,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  DisclaimerBanner,
  ProgressBar,
} from '@/components/ui';
import { getAllBlueprints, getSubtopicTitleTh } from '@/data/registry';
import { isSrsCardDue } from '@/engine/srs';
import { generateStudyPlan } from '@/engine/studyPlan';
import { computeRemainingSeconds } from '@/engine/timer';
import { DEFAULT_PROFILE } from '@/lib/defaults';
import type {
  ExamCategory,
  ExamSessionRecord,
  ItemHistoryRecord,
  LessonProgressRecord,
  SrsCardRecord,
} from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import {
  cn,
  daysUntil,
  formatDurationClock,
  formatThaiDate,
  getExamAccentClasses,
  getTodayIsoDate,
} from '@/lib/utils';

export default function DashboardPage(): React.ReactElement {
  const hydrated = useAppStore((s) => s.hydrated);
  const profile = useAppStore((s) => s.profile);
  const blueprints = React.useMemo(() => getAllBlueprints(), []);

  const [sessions, setSessions] = React.useState<ExamSessionRecord[]>([]);
  const [history, setHistory] = React.useState<ItemHistoryRecord[]>([]);
  const [srsCards, setSrsCards] = React.useState<SrsCardRecord[]>([]);
  const [lessonProgress, setLessonProgress] = React.useState<LessonProgressRecord[]>([]);
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | ExamCategory>('all');

  React.useEffect(() => {
    let active = true;
    void import('@/lib/db')
      .then(({ db }) =>
        Promise.all([
          db.sessions.toArray(),
          db.itemHistory.toArray(),
          db.srsCards.toArray(),
          db.lessonProgress.toArray(),
        ]),
      )
      .then(([sess, hist, srs, lessons]) => {
        if (!active) return;
        setSessions(sess);
        setHistory(hist);
        setSrsCards(srs);
        setLessonProgress(lessons);
      })
      .catch(() => {
        // Leave the default empty dashboard if IndexedDB is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  const daysLeft = daysUntil(profile.examDate);
  const alevelDate = profile.alevelExamDate ?? DEFAULT_PROFILE.alevelExamDate ?? '2027-03-14';
  const alevelDaysLeft = daysUntil(alevelDate);
  const targetCategorySet = React.useMemo(() => {
    const cats = new Set<ExamCategory>();
    for (const exam of profile.targetExams) {
      const bp = blueprints.find((b) => b.exam === exam);
      if (bp) cats.add(bp.category);
    }
    return cats;
  }, [profile.targetExams, blueprints]);
  const hasTgatTpatTarget =
    targetCategorySet.has('tgat') || targetCategorySet.has('tpat') || targetCategorySet.size === 0;
  const hasAlevelTarget = targetCategorySet.has('alevel');
  const visibleBlueprints = React.useMemo(
    () =>
      categoryFilter === 'all'
        ? blueprints
        : blueprints.filter((bp) => bp.category === categoryFilter),
    [blueprints, categoryFilter],
  );
  const todayPrefix = getTodayIsoDate();
  const todayCount = history.filter((h) => {
    const d = new Date(h.answeredAt);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return iso === todayPrefix;
  }).length;
  const dailyPct = Math.min(100, Math.round((todayCount / Math.max(1, profile.dailyGoal)) * 100));

  const dueSrsCount = srsCards.filter((c) => isSrsCardDue(c)).length;
  const latestInProgress = sessions
    .filter((s) => s.status === 'in_progress')
    .sort((a, b) => b.lastSavedAt - a.lastSavedAt)[0];

  const weakTopics = React.useMemo(() => {
    const subtopicAgg = new Map<
      string,
      { exam: string; subtopic: string; earned: number; possible: number; count: number }
    >();
    for (const h of history) {
      const key = `${h.exam}::${h.subtopic}`;
      const entry = subtopicAgg.get(key) ?? {
        exam: h.exam,
        subtopic: h.subtopic,
        earned: 0,
        possible: 0,
        count: 0,
      };
      entry.earned += h.earned;
      entry.possible += h.possible;
      entry.count += 1;
      subtopicAgg.set(key, entry);
    }
    return Array.from(subtopicAgg.values())
      .filter((x) => x.possible > 0)
      .map((x) => ({
        ...x,
        pct: Math.round((x.earned / x.possible) * 100),
        subtopicTitleTh: getSubtopicTitleTh(x.exam, x.subtopic) ?? x.subtopic,
        examCode: blueprints.find((b) => b.exam === x.exam)?.code ?? x.exam.toUpperCase(),
      }))
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 4);
  }, [history, blueprints]);

  const studyPlan = React.useMemo(
    () => generateStudyPlan(profile, history, blueprints),
    [profile, history, blueprints],
  );

  const ringRadius = 24;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - dailyPct / 100);

  return (
    <div className="space-y-6">
      {/* Hero Greeting + Primary Actions */}
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge variant="brand" className="mb-2">
              {STRINGS.app.name} • {STRINGS.app.cycleBadge}
            </Badge>
            <h1 className="text-2xl font-bold text-ink sm:text-3xl">
              {STRINGS.dashboard.greeting}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">{STRINGS.app.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/mock">
                <ClipboardCheck className="h-4 w-4" />
                {STRINGS.dashboard.quickMockCta}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/practice">
                <Target className="h-4 w-4" />
                {STRINGS.dashboard.quickPracticeCta}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Top KPI Grid: Countdown, Streak, Daily Goal Ring, SRS Due */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <span className="truncate">{STRINGS.dashboard.countdownTitle}</span>
          </div>
          {hasTgatTpatTarget && hasAlevelTarget ? (
            <div className="mt-2 space-y-1.5">
              <div className="flex items-baseline justify-between gap-1.5">
                <span className="truncate text-xs font-semibold text-ink-muted">
                  {STRINGS.dashboard.countdownTgatLabel}
                </span>
                <span className="shrink-0 whitespace-nowrap text-sm font-bold text-ink sm:text-base">
                  {daysLeft === null
                    ? '—'
                    : daysLeft > 0
                      ? `${daysLeft} ${STRINGS.common.days}`
                      : '0'}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-1.5 border-t border-border pt-1.5">
                <span className="truncate text-xs font-semibold text-ink-muted">
                  {STRINGS.dashboard.countdownAlevelLabel}
                </span>
                <span className="shrink-0 whitespace-nowrap text-sm font-bold text-brand sm:text-base">
                  {alevelDaysLeft === null
                    ? '—'
                    : alevelDaysLeft > 0
                      ? `${alevelDaysLeft} ${STRINGS.common.days}`
                      : '0'}
                </span>
              </div>
            </div>
          ) : hasAlevelTarget ? (
            <>
              <p className="mt-2 text-2xl font-bold text-ink">
                {alevelDaysLeft === null
                  ? '—'
                  : alevelDaysLeft > 0
                    ? `${alevelDaysLeft} ${STRINGS.common.days}`
                    : '0'}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {STRINGS.dashboard.countdownAlevelLabel} • {formatThaiDate(alevelDate)}
              </p>
            </>
          ) : (
            <>
              <p className="mt-2 text-2xl font-bold text-ink">
                {daysLeft === null
                  ? '—'
                  : daysLeft > 0
                    ? `${daysLeft} ${STRINGS.common.days}`
                    : '0'}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {profile.examDate
                  ? formatThaiDate(profile.examDate)
                  : STRINGS.dashboard.countdownNotSet}
              </p>
            </>
          )}
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <Flame className="h-4 w-4 text-amber-500" />
            <span>{STRINGS.dashboard.streakLabel}</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-ink">
            {profile.currentStreak}{' '}
            <span className="text-sm font-medium text-ink-muted">
              {STRINGS.dashboard.streakUnit}
            </span>
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {STRINGS.dashboard.highestPrefix} {profile.longestStreak} {STRINGS.common.days}
          </p>
        </Card>

        <Card className="flex items-center justify-between gap-1.5 p-4">
          <div className="min-w-0">
            <p className="whitespace-nowrap text-xs font-medium text-ink-muted">
              {STRINGS.dashboard.dailyGoalTitle}
            </p>
            <p className="mt-2 text-2xl font-bold text-ink">
              {todayCount}
              <span className="text-sm font-normal text-ink-muted">/{profile.dailyGoal}</span>
            </p>
            <p className="text-xs text-ink-muted">{dailyPct}%</p>
          </div>
          <svg
            width="48"
            height="48"
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="shrink-0 sm:h-[60px] sm:w-[60px]"
          >
            <circle
              cx="30"
              cy="30"
              r={ringRadius}
              fill="none"
              stroke="rgb(var(--color-surface-muted))"
              strokeWidth="6"
            />
            <circle
              cx="30"
              cy="30"
              r={ringRadius}
              fill="none"
              stroke="rgb(var(--color-brand))"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 30 30)"
            />
          </svg>
        </Card>

        <Card className="flex flex-col justify-between p-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              <RotateCcw className="h-4 w-4 shrink-0 text-rose-500" />
              <span>{STRINGS.dashboard.srsDueTitle}</span>
            </div>
            <p className="mt-2 text-2xl font-bold text-ink">
              {dueSrsCount}{' '}
              <span className="text-sm font-normal text-ink-muted">{STRINGS.common.items}</span>
            </p>
          </div>
          <Link
            to="/review"
            className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-brand hover:underline"
          >
            {dueSrsCount > 0 ? STRINGS.dashboard.srsGoCta : STRINGS.common.viewAll}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </Card>
      </section>

      {/* Onboarding CTA Banner if not configured yet (placed below Hero/KPIs to prevent CLS) */}
      {hydrated && !profile.onboardingDone ? (
        <Card className="border-brand/30 bg-brand-soft/45">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-brand">{STRINGS.onboarding.title}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{STRINGS.onboarding.subtitle}</p>
            </div>
            <Button asChild size="sm">
              <Link to="/onboarding">{STRINGS.common.start}</Link>
            </Button>
          </div>
        </Card>
      ) : null}

      {/* Continue where you left off */}
      {latestInProgress ? (
        <Card className="border-brand/40 bg-brand-soft/30">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <Badge variant="brand">{STRINGS.dashboard.continueTitle}</Badge>
              <h2 className="mt-1.5 text-base font-bold text-ink">{latestInProgress.titleTh}</h2>
              <p className="text-xs text-ink-muted">
                {STRINGS.dashboard.answeredPrefix} {Object.keys(latestInProgress.answers).length}/
                {latestInProgress.questionIds.length} {STRINGS.common.items}
                {latestInProgress.remainingSec !== null
                  ? ` • ${STRINGS.dashboard.timeLeftPrefix} ${formatDurationClock(
                      computeRemainingSeconds(
                        latestInProgress.remainingSec,
                        latestInProgress.lastSavedAt,
                      ),
                    )}`
                  : ''}
              </p>
            </div>
            <Button asChild>
              <Link to={`/mock/run/${latestInProgress.id}`}>
                {STRINGS.dashboard.continueMockCta}
              </Link>
            </Button>
          </div>
        </Card>
      ) : null}

      {/* Per-Exam Progress */}
      <section className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-ink">{STRINGS.dashboard.progressByExam}</h2>
            <Link
              to="/settings"
              className="inline-flex min-h-[44px] items-center text-xs font-semibold text-brand hover:underline sm:hidden"
            >
              {STRINGS.dashboard.editTargets}
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'tgat', 'tpat', 'alevel'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  'min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition',
                  categoryFilter === cat
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {STRINGS.categories[cat]}
              </button>
            ))}
            <Link
              to="/settings"
              className="hidden min-h-[44px] items-center pl-2 text-xs font-semibold text-brand hover:underline sm:inline-flex"
            >
              {STRINGS.dashboard.editTargets}
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleBlueprints.map((bp) => {
            const accent = getExamAccentClasses(bp.accentToken);
            const examHist = history.filter((h) => h.exam === bp.exam);
            const earned = examHist.reduce((s, x) => s + x.earned, 0);
            const possible = examHist.reduce((s, x) => s + x.possible, 0);
            const accuracyPct = possible > 0 ? Math.round((earned / possible) * 100) : 0;
            const lessonsDone = lessonProgress.filter((l) => l.exam === bp.exam).length;
            const latestMock = sessions
              .filter(
                (s) =>
                  s.exam === bp.exam &&
                  s.mode !== 'combined-mock' &&
                  s.status === 'completed' &&
                  s.scoreSummary,
              )
              .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))[0];
            const target = profile.targetScores[bp.exam] ?? Math.round(bp.maxScore * 0.7);

            return (
              <Card
                key={bp.exam}
                className={cn('flex min-w-0 flex-col justify-between border-l-4', accent.border)}
              >
                <div>
                  <CardHeader>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge examAccent={bp.accentToken}>{bp.code}</Badge>
                        {profile.targetExams.includes(bp.exam) ? (
                          <Badge variant="brand">{STRINGS.dashboard.targetExamBadge}</Badge>
                        ) : null}
                      </div>
                      <CardTitle className="mt-2">{bp.titleTh}</CardTitle>
                      <p className="text-xs text-ink-muted">
                        {bp.totalItems} {STRINGS.common.items} • {bp.totalTimeMin}{' '}
                        {STRINGS.common.minutes}
                      </p>
                    </div>
                  </CardHeader>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-ink-muted">
                      <span>{STRINGS.dashboard.avgAccuracy}</span>
                      <span className="font-semibold text-ink">
                        {possible > 0
                          ? `${accuracyPct}% (${examHist.length} ${STRINGS.common.items})`
                          : STRINGS.dashboard.notStarted}
                      </span>
                    </div>
                    <ProgressBar
                      value={accuracyPct}
                      barClassName={accent.bar}
                      label={`${bp.code} ${STRINGS.dashboard.avgAccuracy}`}
                    />

                    <div className="flex justify-between pt-1 text-xs text-ink-muted">
                      <span>
                        {STRINGS.dashboard.lessonsDone}: {lessonsDone}
                      </span>
                      <span>
                        {latestMock?.scoreSummary
                          ? `${STRINGS.dashboard.latestMockPrefix}: ${latestMock.scoreSummary.officialScore}/${latestMock.scoreSummary.officialMaxScore}`
                          : `${STRINGS.dashboard.targetPrefix}: ${target}/${bp.maxScore}`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2 border-t border-border pt-3">
                  <Button asChild variant="outline" size="sm" className="flex-1">
                    <Link to={`/learn?exam=${bp.exam}`}>
                      <BookOpen className="h-3.5 w-3.5" />
                      {STRINGS.nav.learn}
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="sm" className="flex-1">
                    <Link to={`/practice?exam=${bp.exam}`}>
                      <Target className="h-3.5 w-3.5" />
                      {STRINGS.nav.practice}
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Weakest Topics + Auto Study Plan */}
      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-rose-500" />
              {STRINGS.dashboard.weakTopicsTitle}
            </CardTitle>
          </CardHeader>
          {weakTopics.length === 0 ? (
            <p className="text-sm text-ink-muted">{STRINGS.dashboard.weakTopicsEmpty}</p>
          ) : (
            <div className="space-y-3">
              {weakTopics.map((w) => (
                <div
                  key={`${w.exam}-${w.subtopic}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {w.examCode} • {w.subtopicTitleTh}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {STRINGS.dashboard.accuracyLabel} {w.pct}% ({w.count} {STRINGS.common.items})
                    </p>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="shrink-0 whitespace-nowrap"
                  >
                    <Link to={`/practice?exam=${w.exam}`}>{STRINGS.dashboard.practiceWeakCta}</Link>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand" />
              {STRINGS.dashboard.studyPlanTitle}
            </CardTitle>
          </CardHeader>
          <div className="space-y-2.5">
            {studyPlan.map((plan, idx) => (
              <div
                key={`${plan.exam}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{plan.focusLabelTh}</p>
                  <p className="text-xs text-ink-muted">{plan.reasonTh}</p>
                </div>
                <Button
                  asChild
                  size="sm"
                  variant="secondary"
                  className="shrink-0 whitespace-nowrap"
                >
                  <Link to={plan.actionPath}>{STRINGS.common.start}</Link>
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
