import * as React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FlaskConical,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import { QuestionRenderer } from '@/components/exam';
import { Badge, Button, Card, EmptyState, LoadingState, ProgressBar } from '@/components/ui';
import { getAllBlueprints, getBlueprint, loadExamContent } from '@/data/registry';
import { isQuestionAnswered, scoreQuestion } from '@/engine/scoring';
import { enrollOrFailSrsCard } from '@/engine/srs';
import { db, recordStudyActivityStreak } from '@/lib/db';
import type { ExamId, Question, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { formatDurationClock } from '@/lib/utils';

const LazyPeriodicTableDialog = React.lazy(() => import('@/components/exam/PeriodicTableDialog'));

export default function PracticePage(): React.ReactElement {
  const [searchParams, setSearchParams] = useSearchParams();
  const blueprints = React.useMemo(() => getAllBlueprints(), []);
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const pushToast = useAppStore((s) => s.pushToast);

  const examParam = searchParams.get('exam');
  const initialExam = blueprints.some((bp) => bp.exam === examParam) ? examParam : 'tgat1';
  const [exam, setExam] = React.useState<ExamId>(initialExam ?? 'tgat1');
  const [partId, setPartId] = React.useState<string>('all');
  const [sectionId, setSectionId] = React.useState<string>('all');
  const [difficulty, setDifficulty] = React.useState<string>('all');
  const [pool, setPool] = React.useState<Question[]>([]);
  const [loading, setLoading] = React.useState(true);

  // Active drill state
  const [activeSet, setActiveSet] = React.useState<Question[] | null>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, QuestionAnswer>>({});
  const [checkedMap, setCheckedMap] = React.useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = React.useState<Set<string>>(new Set());
  const [elapsedSec, setElapsedSec] = React.useState(0);
  const [periodicOpen, setPeriodicOpen] = React.useState(false);
  const [periodicLoaded, setPeriodicLoaded] = React.useState(false);
  const [sessionStats, setSessionStats] = React.useState({ earned: 0, possible: 0, done: 0 });
  const itemStartRef = React.useRef<number>(Date.now());
  const periodicBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const blueprint = getBlueprint(exam);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    void Promise.all([loadExamContent(exam), db.bookmarks.toArray()])
      .then(([pack, bms]) => {
        if (!active) return;
        setPool(pack.practice);
        setBookmarkedIds(new Set(bms.filter((b) => b.kind === 'question').map((b) => b.targetId)));
        setPartId('all');
        setSectionId('all');
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setPool([]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [exam]);

  React.useEffect(() => {
    if (activeSet) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeSet, currentIndex]);

  // Optional per-question timer
  React.useEffect(() => {
    if (!activeSet || !settings.showPracticeTimer) return;
    const currentQ = activeSet[currentIndex];
    if (!currentQ || checkedMap[currentQ.id]) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - itemStartRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeSet, currentIndex, checkedMap, settings.showPracticeTimer]);

  const filteredPool = React.useMemo(() => {
    return pool.filter((q) => {
      if (partId !== 'all' && q.part !== partId) return false;
      if (sectionId !== 'all' && q.section !== sectionId) return false;
      if (difficulty !== 'all' && String(q.difficulty) !== difficulty) return false;
      return true;
    });
  }, [pool, partId, sectionId, difficulty]);

  const handleExamChange = (nextExam: ExamId) => {
    setExam(nextExam);
    searchParams.set('exam', nextExam);
    setSearchParams(searchParams, { replace: true });
    setActiveSet(null);
  };

  const handleStartPractice = () => {
    if (filteredPool.length === 0) return;
    setActiveSet(filteredPool);
    setCurrentIndex(0);
    setAnswers({});
    setCheckedMap({});
    setSessionStats({ earned: 0, possible: 0, done: 0 });
    itemStartRef.current = Date.now();
    setElapsedSec(0);
  };

  const handleCheckCurrent = async () => {
    if (!activeSet) return;
    const q = activeSet[currentIndex];
    if (!q) return;
    const ans = answers[q.id];
    const elapsedMs = Date.now() - itemStartRef.current;
    const result = scoreQuestion(q, ans, {
      wrongCodePenaltyRatio: blueprint?.linkageScoring?.wrongCodePenaltyRatio ?? 0.25,
    });

    setCheckedMap((prev) => ({ ...prev, [q.id]: true }));
    setSessionStats((prev) => ({
      earned: Number((prev.earned + result.earned).toFixed(2)),
      possible: Number((prev.possible + result.possible).toFixed(2)),
      done: prev.done + 1,
    }));

    const now = Date.now();
    await db.itemHistory.add({
      questionId: q.id,
      exam: q.exam,
      part: q.part,
      section: q.section,
      topic: q.topic,
      subtopic: q.subtopic,
      answeredAt: now,
      earned: result.earned,
      possible: result.possible,
      isCorrect: result.isFullCredit,
      elapsedMs,
    });

    if (!result.isFullCredit) {
      const existing = await db.srsCards.get(q.id);
      await db.srsCards.put(enrollOrFailSrsCard(existing, q, now));
      pushToast(
        result.earned > 0 ? STRINGS.practice.partialFeedback : STRINGS.practice.wrongFeedback,
        'warning',
      );
    } else {
      pushToast(STRINGS.practice.correctFeedback, 'success');
    }

    await recordStudyActivityStreak();
  };

  const handleToggleBookmark = async (q: Question) => {
    const key = `question:${q.id}`;
    if (bookmarkedIds.has(q.id)) {
      await db.bookmarks.delete(key);
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        next.delete(q.id);
        return next;
      });
    } else {
      await db.bookmarks.put({
        key,
        kind: 'question',
        targetId: q.id,
        exam: q.exam,
        titleTh: `${q.exam.toUpperCase()} — ${q.topic}`,
        createdAt: Date.now(),
      });
      setBookmarkedIds((prev) => new Set(prev).add(q.id));
    }
  };

  // Active Practice Runner View
  if (activeSet) {
    const currentQ = activeSet[currentIndex];
    const isFinished = !currentQ;

    if (isFinished) {
      const pct =
        sessionStats.possible > 0
          ? Math.round((sessionStats.earned / sessionStats.possible) * 100)
          : 0;
      return (
        <Card className="mx-auto max-w-xl text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
          <h1 className="mt-3 text-2xl font-bold text-ink">{STRINGS.practice.finishPractice}</h1>
          <p className="mt-2 text-4xl font-extrabold text-brand">{pct}%</p>
          <p className="mt-1 text-sm text-ink-muted">
            {sessionStats.earned} / {sessionStats.possible} {STRINGS.common.points} (
            {sessionStats.done} {STRINGS.common.items})
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button variant="outline" onClick={() => setActiveSet(null)}>
              {STRINGS.common.back}
            </Button>
            <Button onClick={handleStartPractice}>
              <RotateCcw className="h-4 w-4" />
              {STRINGS.results.retakeCta}
            </Button>
          </div>
        </Card>
      );
    }

    const isChecked = Boolean(checkedMap[currentQ.id]);
    const hasAnswer = isQuestionAnswered(currentQ, answers[currentQ.id]);
    const isBookmarked = bookmarkedIds.has(currentQ.id);
    const hasPeriodicTable = blueprint?.referenceSheet === 'periodic-table';

    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => setActiveSet(null)}>
            {STRINGS.common.back}
          </Button>
          <div className="flex items-center gap-2">
            {hasPeriodicTable ? (
              <Button
                ref={periodicBtnRef}
                variant="outline"
                size="sm"
                className="min-w-[44px]"
                aria-label={STRINGS.periodicTable.triggerBtn}
                onClick={() => {
                  setPeriodicLoaded(true);
                  setPeriodicOpen(true);
                }}
              >
                <FlaskConical className="h-4 w-4" />
                <span className="hidden sm:inline">{STRINGS.periodicTable.triggerBtn}</span>
              </Button>
            ) : null}
            {settings.showPracticeTimer ? (
              <Badge>
                <Clock className="h-3.5 w-3.5" />
                {formatDurationClock(elapsedSec)}
              </Badge>
            ) : null}
            <Badge variant="brand">
              {currentIndex + 1} / {activeSet.length}
            </Badge>
            <Button
              variant={isBookmarked ? 'secondary' : 'outline'}
              size="sm"
              className="min-w-[44px]"
              aria-label={isBookmarked ? STRINGS.common.bookmarked : STRINGS.common.bookmark}
              aria-pressed={isBookmarked}
              onClick={() => void handleToggleBookmark(currentQ)}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {isBookmarked ? STRINGS.common.bookmarked : STRINGS.common.bookmark}
              </span>
            </Button>
          </div>
        </div>

        <ProgressBar
          value={currentIndex + 1}
          max={activeSet.length}
          label={`${STRINGS.practice.title} ${currentIndex + 1}/${activeSet.length}`}
        />
        <div className="sr-only" aria-live="polite" role="status">
          {STRINGS.a11y.questionChanged(
            currentIndex + 1,
            activeSet.length,
            STRINGS.common.questionTypes[currentQ.type],
          )}
        </div>

        <Card>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge>{STRINGS.common.questionTypes[currentQ.type]}</Badge>
            <Badge>
              {STRINGS.common.difficulty.label}: {STRINGS.common.difficulty[currentQ.difficulty]}
            </Badge>
            <Badge>{currentQ.topic}</Badge>
          </div>

          <QuestionRenderer
            question={currentQ}
            answer={answers[currentQ.id]}
            showFeedback={isChecked}
            disabled={isChecked}
            onChange={(ans) => setAnswers((prev) => ({ ...prev, [currentQ.id]: ans }))}
          />
        </Card>

        <div className="flex justify-end gap-3">
          {!isChecked ? (
            <Button size="lg" disabled={!hasAnswer} onClick={() => void handleCheckCurrent()}>
              <CheckCircle2 className="h-4 w-4" />
              {STRINGS.practice.checkAnswer}
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={() => {
                setCurrentIndex((i) => i + 1);
                itemStartRef.current = Date.now();
                setElapsedSec(0);
              }}
            >
              {currentIndex + 1 < activeSet.length
                ? STRINGS.practice.nextQuestion
                : STRINGS.practice.finishPractice}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>

        {hasPeriodicTable && periodicLoaded ? (
          <React.Suspense fallback={null}>
            <LazyPeriodicTableDialog
              open={periodicOpen}
              onOpenChange={setPeriodicOpen}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                periodicBtnRef.current?.focus();
              }}
            />
          </React.Suspense>
        ) : null}
      </div>
    );
  }

  // Filter / Setup View
  const parts = blueprint?.parts ?? [];
  const sections = parts
    .filter((p) => partId === 'all' || p.id === partId)
    .flatMap((p) => p.sections);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink">{STRINGS.practice.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{STRINGS.practice.subtitle}</p>
      </header>

      <Card className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.practice.filterExam}
            <select
              value={exam}
              onChange={(e) => handleExamChange(e.target.value as ExamId)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            >
              {(['tgat', 'tpat', 'alevel'] as const).map((cat) => {
                const group = blueprints.filter((bp) => bp.category === cat);
                if (group.length === 0) return null;
                return (
                  <optgroup key={cat} label={STRINGS.categories[cat]}>
                    {group.map((bp) => (
                      <option key={bp.exam} value={bp.exam}>
                        {bp.code} — {bp.titleTh}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </label>

          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.practice.filterPart}
            <select
              value={partId}
              onChange={(e) => {
                setPartId(e.target.value);
                setSectionId('all');
              }}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            >
              <option value="all">{STRINGS.common.all}</option>
              {parts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.titleTh}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.practice.filterSection}
            <select
              value={sectionId}
              onChange={(e) => setSectionId(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            >
              <option value="all">{STRINGS.common.all}</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.titleTh}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.practice.filterDifficulty}
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            >
              <option value="all">{STRINGS.common.all}</option>
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d} value={String(d)}>
                  {d} — {STRINGS.common.difficulty[d]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={settings.showPracticeTimer}
              onChange={(e) => void updateSettings({ showPracticeTimer: e.target.checked })}
              className="h-4 w-4 rounded accent-brand"
            />
            <span>{STRINGS.practice.timerToggle}</span>
          </label>

          <div className="flex items-center gap-3">
            <span className="text-sm text-ink-muted">
              {STRINGS.practice.matchedItems}:{' '}
              <strong className="text-ink">{filteredPool.length}</strong> {STRINGS.common.items}
            </span>
            <Button disabled={loading || filteredPool.length === 0} onClick={handleStartPractice}>
              <Play className="h-4 w-4" />
              {STRINGS.practice.startPracticeCta}
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <LoadingState />
      ) : filteredPool.length === 0 ? (
        <EmptyState title={STRINGS.practice.noItemsFound} icon={<Target className="h-6 w-6" />} />
      ) : null}
    </div>
  );
}
