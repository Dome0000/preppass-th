import * as React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  Home,
  Info,
  RotateCcw,
  Target,
} from 'lucide-react';
import { QuestionRenderer } from '@/components/exam';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  ErrorState,
  LoadingState,
  ProgressBar,
} from '@/components/ui';
import { getBlueprint, getSubtopicTitleById, loadMultipleExamContents } from '@/data/registry';
import { db } from '@/lib/db';
import type { ExamSessionRecord, Question } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, formatDurationClock, formatThaiDate } from '@/lib/utils';
import { downloadResultCardPng } from './shareCard';

const LazyAttemptHistoryChart = React.lazy(() => import('./AttemptHistoryChart'));

export default function ResultsPage(): React.ReactElement {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);

  const [session, setSession] = React.useState<ExamSessionRecord | null>(null);
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [historySessions, setHistorySessions] = React.useState<ExamSessionRecord[]>([]);
  const [reviewFilter, setReviewFilter] = React.useState<'all' | 'wrong' | 'flagged'>('all');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    async function load() {
      if (!sessionId) {
        setLoading(false);
        return;
      }
      const record = await db.sessions.get(sessionId);
      if (!record || !record.scoreSummary) {
        setLoading(false);
        return;
      }

      const neededExams =
        record.mode === 'combined-mock' ? ['tgat1', 'tgat2', 'tgat3'] : [record.exam];
      const [allPacks, allSameExamSessions] = await Promise.all([
        loadMultipleExamContents(neededExams),
        db.sessions
          .where('exam')
          .equals(record.exam)
          .filter(
            (s) =>
              s.status === 'completed' &&
              Boolean(s.scoreSummary) &&
              (record.mode === 'combined-mock'
                ? s.mode === 'combined-mock'
                : s.mode !== 'combined-mock'),
          )
          .toArray(),
      ]);

      const qMap = new Map<string, Question>();
      for (const pack of allPacks) {
        for (const q of pack.practice) qMap.set(q.id, q);
        for (const m of Object.values(pack.mocks)) {
          for (const q of m.questions) qMap.set(q.id, q);
        }
      }

      const ordered = record.questionIds
        .map((id) => qMap.get(id))
        .filter((q): q is Question => Boolean(q));

      if (!active) return;
      setSession(record);
      setQuestions(ordered);
      setHistorySessions(
        allSameExamSessions.sort((a, b) => (a.completedAt ?? 0) - (b.completedAt ?? 0)),
      );
      setLoading(false);
    }

    void load().catch(() => {
      if (!active) return;
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [sessionId]);

  if (loading) return <LoadingState />;
  if (!session || !session.scoreSummary) {
    return <ErrorState message={STRINGS.common.errorGeneric} onRetry={() => navigate('/mock')} />;
  }

  const summary = session.scoreSummary;
  const isCombined = session.mode === 'combined-mock';
  const blueprint = isCombined ? undefined : getBlueprint(session.exam);
  const examCode = isCombined ? 'TGAT' : (blueprint?.code ?? session.exam.toUpperCase());
  const rawTargetScore = isCombined
    ? (profile.targetScores.tgat1 ?? 70) +
      (profile.targetScores.tgat2 ?? 70) +
      (profile.targetScores.tgat3 ?? 75)
    : (profile.targetScores[session.exam] ?? Math.round(summary.officialMaxScore * 0.7));
  const targetScore =
    !isCombined &&
    blueprint &&
    blueprint.maxScore > 0 &&
    summary.officialMaxScore !== blueprint.maxScore
      ? Number(((rawTargetScore / blueprint.maxScore) * summary.officialMaxScore).toFixed(1))
      : rawTargetScore;
  const targetGap = Number((targetScore - summary.officialScore).toFixed(1));
  const flaggedSet = new Set(session.flaggedIds);

  const filteredQuestions = questions.filter((q) => {
    if (reviewFilter === 'wrong') {
      return !(summary.itemScores[q.id]?.isFullCredit ?? false);
    }
    if (reviewFilter === 'flagged') {
      return flaggedSet.has(q.id);
    }
    return true;
  });

  const chartData = historySessions.map((s, idx) => ({
    label: `#${idx + 1}`,
    scaled100: s.scoreSummary?.scaled100 ?? 0,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Badge examAccent={blueprint?.accentToken}>{examCode}</Badge>
          <h1 className="mt-2 text-2xl font-bold text-ink">{STRINGS.results.title}</h1>
          <p className="text-sm text-ink-muted">
            {session.titleTh} •{' '}
            {formatThaiDate(new Date(session.completedAt ?? Date.now()).toISOString())}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadResultCardPng(session, summary, examCode)}
          >
            <Download className="h-4 w-4" />
            {STRINGS.results.shareCardCta}
          </Button>
          <Button asChild size="sm">
            <Link to="/mock">
              <RotateCcw className="h-4 w-4" />
              {STRINGS.results.retakeCta}
            </Link>
          </Button>
          <Button asChild variant="secondary" size="sm">
            <Link to="/">
              <Home className="h-4 w-4" />
              {STRINGS.results.backToDashboard}
            </Link>
          </Button>
        </div>
      </div>

      {/* Primary Score Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-brand/30 bg-brand-soft/30">
          <p className="text-xs font-semibold text-brand">{STRINGS.results.scaled100}</p>
          <p data-testid="result-scaled-score" className="mt-2 text-4xl font-extrabold text-brand">
            {summary.scaled100}
            <span className="text-base font-medium text-ink-muted"> / 100</span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {STRINGS.results.rawScore}: {summary.rawEarned} / {summary.rawPossible}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-semibold text-ink-muted">{STRINGS.results.officialScore}</p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {summary.officialScore}
            <span className="text-sm font-normal text-ink-muted">
              {' '}
              / {summary.officialMaxScore}
            </span>
          </p>
          {summary.weightedQuotaScore ? (
            <p className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-300">
              {summary.weightedQuotaScore.labelTh}: {summary.weightedQuotaScore.score} /{' '}
              {summary.weightedQuotaScore.maxScore}
            </p>
          ) : (
            <p className="mt-1 text-xs text-ink-muted">
              {STRINGS.results.answeredPrefix} {summary.answeredCount} / {summary.totalQuestions}{' '}
              {STRINGS.common.items}
            </p>
          )}
        </Card>

        <Card>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
            <Award className="h-4 w-4 text-teal-600" />
            {STRINGS.results.tScoreTitle}
          </p>
          {summary.estimatedTScore ? (
            <>
              <p className="mt-2 text-3xl font-bold text-ink">
                T = {summary.estimatedTScore.tScore}
              </p>
              <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                {STRINGS.results.percentileLabel} {summary.estimatedTScore.percentile} •{' '}
                {summary.estimatedTScore.benchmarkYear}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">—</p>
          )}
        </Card>

        <Card>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
            <Clock className="h-4 w-4 text-brand" />
            {STRINGS.results.pacingTitle}
          </p>
          <p className="mt-2 text-3xl font-bold text-ink">
            {summary.avgSecondsPerItem}
            <span className="text-sm font-normal text-ink-muted">
              {' '}
              {STRINGS.results.pacingUnit}
            </span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {STRINGS.results.totalTimeUsed}: {formatDurationClock(summary.totalElapsedSec)}
          </p>
        </Card>
      </section>

      {/* Target Comparison + T-Score Disclaimer */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Target className="h-4 w-4 text-brand" />
              {STRINGS.results.targetComparison} ({targetScore}/{summary.officialMaxScore})
            </p>
            {targetGap <= 0 ? (
              <Badge variant="success" className="shrink-0 whitespace-nowrap">
                <CheckCircle2 className="h-3 w-3" />
                {STRINGS.results.targetMet}
              </Badge>
            ) : (
              <Badge variant="warning" className="shrink-0 whitespace-nowrap">
                {STRINGS.results.targetGapPrefix} {targetGap} {STRINGS.results.targetGapSuffix}
              </Badge>
            )}
          </div>
          <div className="mt-3">
            <ProgressBar
              value={summary.officialScore}
              max={targetScore}
              label={STRINGS.results.targetComparison}
            />
          </div>
        </Card>

        <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface-muted/60 p-4 text-xs text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <p>{STRINGS.results.tScoreDisclaimer}</p>
        </div>
      </div>

      {/* Section Breakdown + Attempt History Chart */}
      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{STRINGS.results.sectionBreakdownTitle}</CardTitle>
          </CardHeader>
          <div className="space-y-3.5">
            {summary.sectionBreakdown.map((sec) => (
              <div key={sec.sectionId} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-ink">{sec.sectionTitleTh}</span>
                  <span className="shrink-0 font-semibold text-ink">
                    {sec.earned}/{sec.possible} ({sec.scaled100}%) • {sec.avgSecondsPerItem}{' '}
                    {STRINGS.results.secPerItemShort}
                  </span>
                </div>
                <ProgressBar
                  value={sec.scaled100}
                  label={`${STRINGS.results.sectionBreakdownTitle} ${sec.sectionTitleTh}`}
                />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{STRINGS.results.historyChartTitle}</CardTitle>
          </CardHeader>
          {chartData.length < 2 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              {STRINGS.results.historyChartEmpty}
            </p>
          ) : (
            <React.Suspense fallback={<LoadingState />}>
              <LazyAttemptHistoryChart data={chartData} />
            </React.Suspense>
          )}
        </Card>
      </section>

      {/* Topic Breakdown Pills */}
      <Card>
        <CardHeader>
          <CardTitle>{STRINGS.results.topicBreakdownTitle}</CardTitle>
        </CardHeader>
        <div className="flex shrink-0 flex-wrap gap-2">
          {summary.topicBreakdown.map((t) => (
            <div
              key={`${t.topic}-${t.subtopic}`}
              className="rounded-xl border border-border bg-surface-muted/50 px-3 py-2 text-xs"
            >
              <span className="font-semibold text-ink">
                {getSubtopicTitleById(t.subtopic) ?? t.topic}
              </span>
              <span className="mx-1.5 text-ink-muted">•</span>
              <span
                className={cn(
                  'font-bold',
                  t.accuracyPct >= 75
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : t.accuracyPct >= 50
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-rose-700 dark:text-rose-300',
                )}
              >
                {t.accuracyPct}%
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Full Question-by-Question Review */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-xl font-bold text-ink">{STRINGS.results.reviewSectionTitle}</h2>
          <div className="flex shrink-0 flex-wrap gap-2">
            {(
              [
                ['all', STRINGS.results.filterAll],
                ['wrong', STRINGS.results.filterWrong],
                ['flagged', STRINGS.results.filterFlagged],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={reviewFilter === key}
                onClick={() => setReviewFilter(key)}
                className={cn(
                  'min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition',
                  reviewFilter === key
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.map((q) => {
          const origIdx = questions.findIndex((item) => item.id === q.id);
          const itemScore = summary.itemScores[q.id];
          const isFlagged = flaggedSet.has(q.id);
          return (
            <Card key={q.id}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="brand">
                    {STRINGS.common.items} {origIdx + 1}
                  </Badge>
                  <Badge variant={itemScore?.isFullCredit ? 'success' : 'warning'}>
                    {itemScore?.earned ?? 0} / {itemScore?.possible ?? 1} {STRINGS.common.points}
                  </Badge>
                  {isFlagged ? (
                    <Badge variant="warning">
                      <Flag className="h-3 w-3" />
                      {STRINGS.mock.flagged}
                    </Badge>
                  ) : null}
                </div>
                <span className="text-xs text-ink-muted">
                  {Math.round((session.perItemMs[q.id] ?? 0) / 1000)} {STRINGS.common.seconds}
                </span>
              </div>

              <QuestionRenderer
                question={q}
                answer={session.answers[q.id]}
                showFeedback
                disabled
                groupLabel={`${STRINGS.a11y.choicesGroup} ${STRINGS.common.items} ${origIdx + 1}`}
                onChange={() => undefined}
              />
            </Card>
          );
        })}
      </section>
    </div>
  );
}
