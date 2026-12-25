import * as React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  FlaskConical,
  LayoutGrid,
  LogOut,
} from 'lucide-react';
import { QuestionPalette, QuestionRenderer } from '@/components/exam';
import { Badge, Button, Dialog, DialogContent, ErrorState, LoadingState } from '@/components/ui';
import { getBlueprint, loadMultipleExamContents } from '@/data/registry';
import { countAnsweredItems, countQuestionItems, countUnansweredItems } from '@/engine/scoring';
import { finalizeAndPersistSession } from '@/engine/sessionPersistence';
import { computeRemainingExactSeconds, isFiveMinuteWarning, isTimeUp } from '@/engine/timer';
import { db } from '@/lib/db';
import type { ExamSessionRecord, Question, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, formatDurationClock } from '@/lib/utils';

const LazyPeriodicTableDialog = React.lazy(() => import('@/components/exam/PeriodicTableDialog'));

export default function MockRunnerPage(): React.ReactElement {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const pushToast = useAppStore((s) => s.pushToast);

  const [session, setSession] = React.useState<ExamSessionRecord | null>(null);
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [remainingSec, setRemainingSec] = React.useState<number | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [periodicOpen, setPeriodicOpen] = React.useState(false);
  const [periodicLoaded, setPeriodicLoaded] = React.useState(false);
  const [submitOpen, setSubmitOpen] = React.useState(false);
  const [exitOpen, setExitOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [srAnnouncement, setSrAnnouncement] = React.useState('');

  const sessionRef = React.useRef<ExamSessionRecord | null>(null);
  const questionsRef = React.useRef<Question[]>([]);
  const itemEnteredAtRef = React.useRef<number>(Date.now());
  const deadlineMsRef = React.useRef<number | null>(null);
  const submittedRef = React.useRef(false);
  const announcedMilestonesRef = React.useRef<Set<number>>(new Set());
  const modalOpenRef = React.useRef(false);
  const paletteBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const periodicBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const submitReturnFocusRef = React.useRef<HTMLButtonElement | null>(null);
  const exitReturnFocusRef = React.useRef<HTMLButtonElement | null>(null);

  sessionRef.current = session;
  questionsRef.current = questions;
  modalOpenRef.current = submitOpen || exitOpen || paletteOpen || periodicOpen;

  const getLiveRemainingExact = React.useCallback((nowMs: number = Date.now()): number | null => {
    if (deadlineMsRef.current === null) return null;
    return Math.max(0, (deadlineMsRef.current - nowMs) / 1000);
  }, []);

  const getLiveRemainingDisplay = React.useCallback(
    (nowMs: number = Date.now()): number | null => {
      const exact = getLiveRemainingExact(nowMs);
      return exact === null ? null : Math.ceil(exact);
    },
    [getLiveRemainingExact],
  );

  // Load session + questions + compute drift-corrected remaining time
  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    deadlineMsRef.current = null;
    submittedRef.current = false;
    async function load() {
      if (!sessionId) {
        setError(STRINGS.common.errorGeneric);
        setLoading(false);
        return;
      }
      const record = await db.sessions.get(sessionId);
      if (!record) {
        setError(STRINGS.common.errorGeneric);
        setLoading(false);
        return;
      }
      if (record.status === 'completed') {
        navigate(`/results/${record.id}`, { replace: true });
        return;
      }

      const neededExams =
        record.mode === 'combined-mock' ? ['tgat1', 'tgat2', 'tgat3'] : [record.exam];
      const allPacks = await loadMultipleExamContents(neededExams);
      const qMap = new Map<string, Question>();
      for (const pack of allPacks) {
        for (const q of pack.practice) qMap.set(q.id, q);
        for (const mockSet of Object.values(pack.mocks)) {
          for (const q of mockSet.questions) qMap.set(q.id, q);
        }
      }

      const orderedQuestions = record.questionIds
        .map((id) => qMap.get(id))
        .filter((q): q is Question => Boolean(q));

      if (!active) return;

      const now = Date.now();
      const restoredExact =
        record.remainingSec !== null
          ? computeRemainingExactSeconds(record.remainingSec, record.lastSavedAt, now)
          : null;
      deadlineMsRef.current = restoredExact !== null ? now + restoredExact * 1000 : null;
      const restoredDisplay = restoredExact !== null ? Math.ceil(restoredExact) : null;

      // Reset milestone tracker per session and pre-skip milestones already <= initial remaining time
      announcedMilestonesRef.current = new Set();
      if (restoredDisplay !== null) {
        for (const m of [900, 300, 60]) {
          if (restoredDisplay <= m) announcedMilestonesRef.current.add(m);
        }
      }

      const hydratedRecord: ExamSessionRecord = {
        ...record,
        remainingSec: restoredExact,
        lastSavedAt: now,
      };
      await db.sessions.put(hydratedRecord);

      setSession(hydratedRecord);
      setQuestions(orderedQuestions);
      setRemainingSec(restoredDisplay);
      itemEnteredAtRef.current = now;
      setLoading(false);
    }

    void load().catch(() => {
      if (!active) return;
      setError(STRINGS.common.errorGeneric);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [sessionId, navigate]);

  const flushItemTime = React.useCallback((curr: ExamSessionRecord): ExamSessionRecord => {
    const now = Date.now();
    const elapsed = Math.max(0, now - itemEnteredAtRef.current);
    itemEnteredAtRef.current = now;
    const activeQId = curr.questionIds[curr.currentIndex];
    if (!activeQId) return { ...curr, lastSavedAt: now };
    return {
      ...curr,
      lastSavedAt: now,
      perItemMs: {
        ...curr.perItemMs,
        [activeQId]: (curr.perItemMs[activeQId] ?? 0) + elapsed,
      },
    };
  }, []);

  const persistSession = React.useCallback((next: ExamSessionRecord) => {
    sessionRef.current = next;
    setSession(next);
    void db.sessions.put(next);
  }, []);

  const handleFinalizeSubmit = React.useCallback(async () => {
    if (submittedRef.current || !sessionRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      const liveExact = getLiveRemainingExact();
      const flushed = flushItemTime({
        ...sessionRef.current,
        remainingSec: liveExact ?? sessionRef.current.remainingSec,
      });
      const { completedSession } = await finalizeAndPersistSession(flushed, questionsRef.current);
      navigate(`/results/${completedSession.id}`, { replace: true });
    } catch {
      submittedRef.current = false;
      setSubmitting(false);
      pushToast(STRINGS.common.errorGeneric, 'error');
    }
  }, [flushItemTime, getLiveRemainingExact, navigate, pushToast]);

  const checkTimerTick = React.useCallback(() => {
    const nextRem = getLiveRemainingDisplay();
    if (nextRem === null || submittedRef.current) return;
    setRemainingSec(nextRem);

    // Announce the lowest crossed milestone (even after background tab suspension)
    for (const milestone of [60, 300, 900]) {
      if (nextRem <= milestone && !announcedMilestonesRef.current.has(milestone)) {
        announcedMilestonesRef.current.add(milestone);
        // Mark any higher unannounced milestones as skipped so only lowest relevant fires
        for (const higher of [60, 300, 900]) {
          if (higher > milestone) announcedMilestonesRef.current.add(higher);
        }
        if (nextRem > 0) {
          const mins = Math.max(1, Math.ceil(nextRem / 60));
          setSrAnnouncement(`${STRINGS.a11y.timerRemaining} ${mins} ${STRINGS.common.minutes}`);
        }
        break;
      }
    }

    if (isTimeUp(nextRem)) {
      void handleFinalizeSubmit();
    }
  }, [getLiveRemainingDisplay, handleFinalizeSubmit]);

  // Drift-corrected wall-clock interval (never torn down on individual answer/flag updates)
  const hasTimer = !loading && deadlineMsRef.current !== null;
  React.useEffect(() => {
    if (!hasTimer) return;
    checkTimerTick();
    const interval = window.setInterval(checkTimerTick, 1000);
    return () => window.clearInterval(interval);
  }, [hasTimer, checkTimerTick]);

  // Periodic autosave & visibilitychange persistence + immediate foreground catch-up
  React.useEffect(() => {
    const saveNow = () => {
      const curr = sessionRef.current;
      if (!curr || submittedRef.current) return;
      const nextRem = getLiveRemainingExact();
      const updated = flushItemTime({ ...curr, remainingSec: nextRem });
      sessionRef.current = updated;
      void db.sessions.put(updated);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        saveNow();
      } else if (document.visibilityState === 'visible') {
        checkTimerTick();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('beforeunload', saveNow);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('beforeunload', saveNow);
    };
  }, [checkTimerTick, flushItemTime, getLiveRemainingExact]);

  const currentQuestion = session ? questions[session.currentIndex] : undefined;

  const handleAnswerChange = React.useCallback(
    (answer: QuestionAnswer) => {
      const curr = sessionRef.current;
      const q = curr ? questionsRef.current[curr.currentIndex] : undefined;
      if (!curr || !q) return;
      const updated = flushItemTime({
        ...curr,
        remainingSec: getLiveRemainingExact(),
        answers: { ...curr.answers, [q.id]: answer },
      });
      persistSession(updated);
    },
    [flushItemTime, getLiveRemainingExact, persistSession],
  );

  const handleToggleFlag = React.useCallback(() => {
    const curr = sessionRef.current;
    const q = curr ? questionsRef.current[curr.currentIndex] : undefined;
    if (!curr || !q) return;
    const exists = curr.flaggedIds.includes(q.id);
    const nextFlags = exists
      ? curr.flaggedIds.filter((id) => id !== q.id)
      : [...curr.flaggedIds, q.id];
    persistSession(
      flushItemTime({ ...curr, remainingSec: getLiveRemainingExact(), flaggedIds: nextFlags }),
    );
  }, [flushItemTime, getLiveRemainingExact, persistSession]);

  const handleJump = React.useCallback(
    (index: number) => {
      const curr = sessionRef.current;
      if (!curr) return;
      const clamped = Math.max(0, Math.min(questionsRef.current.length - 1, index));
      persistSession(
        flushItemTime({ ...curr, remainingSec: getLiveRemainingExact(), currentIndex: clamped }),
      );
      setPaletteOpen(false);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    },
    [flushItemTime, getLiveRemainingExact, persistSession],
  );

  // Keyboard shortcuts: 1-5 select choice, F flag, ArrowLeft/ArrowRight navigate
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          target.closest('[role="dialog"]'))
      ) {
        return;
      }
      const curr = sessionRef.current;
      const q = curr ? questionsRef.current[curr.currentIndex] : undefined;
      if (!curr || !q) return;

      if (e.key === 'ArrowRight') {
        if (target?.closest('[role="radiogroup"]')) return;
        e.preventDefault();
        handleJump(curr.currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        if (target?.closest('[role="radiogroup"]')) return;
        e.preventDefault();
        handleJump(curr.currentIndex - 1);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleToggleFlag();
      } else if (/^[1-5]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.type === 'mcq' || q.type === 'figure-mcq') {
          const choice = q.choices[idx];
          if (choice) handleAnswerChange({ kind: 'single', choiceId: choice.id });
        } else if (q.type === 'weighted-sjt' && !q.multiSelect) {
          const choice = q.choices[idx];
          if (choice) handleAnswerChange({ kind: 'single', choiceId: choice.id });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswerChange, handleJump, handleToggleFlag]);

  if (loading) return <LoadingState />;
  if (error || !session || !currentQuestion) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <ErrorState
          message={error ?? STRINGS.common.errorGeneric}
          onRetry={() => navigate('/mock')}
        />
      </div>
    );
  }

  const fiveMinWarn = isFiveMinuteWarning(remainingSec, session.timeLimitSec);
  const timeUpNow = isTimeUp(remainingSec);
  const isFlagged = session.flaggedIds.includes(currentQuestion.id);
  const answeredCount = questions.filter(
    (q) => countAnsweredItems(q, session.answers[q.id]) > 0,
  ).length;
  const unansweredCount = questions.reduce(
    (acc, q) => acc + countUnansweredItems(q, session.answers[q.id]),
    0,
  );
  const incompleteComplexCount = questions.filter((q) => {
    if (q.type !== 'complex-mcq') return false;
    const ans = session.answers[q.id];
    if (ans?.kind !== 'complex') return false;
    const filled = q.statements.filter((st) => Boolean(ans.choices[st.id])).length;
    return filled > 0 && filled < q.statements.length;
  }).length;

  const totalBlueprintItems = questions.reduce((acc, q) => acc + countQuestionItems(q), 0);
  const timerClock = remainingSec !== null ? formatDurationClock(remainingSec) : '';
  const hasPeriodicTable = getBlueprint(session.exam)?.referenceSheet === 'periodic-table';

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {/* Screen-reader milestone & question-change announcements */}
      <div className="sr-only" aria-live="polite" role="status">
        {srAnnouncement}
      </div>
      <div className="sr-only" aria-live="polite" role="status">
        {STRINGS.a11y.questionChanged(
          session.currentIndex + 1,
          questions.length,
          STRINGS.common.questionTypes[currentQuestion.type],
        )}
      </div>

      {/* Sticky Focus Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 px-3 py-2.5 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              aria-label={STRINGS.mock.exitMockBtn}
              onClick={(e) => {
                exitReturnFocusRef.current = e.currentTarget;
                setExitOpen(true);
              }}
            >
              <LogOut className="h-4 w-4" />
            </Button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink">{session.titleTh}</p>
              <p className="truncate text-xs text-ink-muted">
                {STRINGS.common.items} {session.currentIndex + 1} / {questions.length}
                {totalBlueprintItems !== questions.length
                  ? ` (${totalBlueprintItems} ${STRINGS.common.items})`
                  : ''}
                <span className="hidden sm:inline"> • {STRINGS.mock.autosaved}</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {remainingSec !== null ? (
              <div
                data-testid="mock-timer"
                role="timer"
                aria-label={`${STRINGS.a11y.timerRemaining} ${timerClock}`}
                className={cn(
                  'inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-sm font-bold sm:px-3',
                  fiveMinWarn || timeUpNow
                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
                    : 'border-border bg-surface-muted text-ink',
                )}
              >
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{timerClock}</span>
              </div>
            ) : null}

            {hasPeriodicTable ? (
              <Button
                ref={periodicBtnRef}
                variant="outline"
                size="sm"
                aria-label={STRINGS.periodicTable.triggerBtn}
                onClick={() => {
                  setPeriodicLoaded(true);
                  setPeriodicOpen(true);
                }}
                className="min-w-[44px]"
              >
                <FlaskConical className="h-4 w-4" />
                <span className="hidden md:inline">{STRINGS.periodicTable.triggerBtn}</span>
              </Button>
            ) : null}

            <Button
              ref={paletteBtnRef}
              variant="outline"
              size="icon"
              onClick={() => setPaletteOpen((o) => !o)}
              aria-label={STRINGS.mock.paletteTitle}
              className="lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>

            <Button
              size="sm"
              aria-label={STRINGS.mock.submitExamCta}
              onClick={(e) => {
                submitReturnFocusRef.current = e.currentTarget;
                setSubmitOpen(true);
              }}
              disabled={submitting}
              className="min-w-[44px]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span className="hidden sm:inline">{STRINGS.mock.submitExamCta}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Warning Banners */}
      {timeUpNow ? (
        <div
          role="alert"
          className="bg-rose-600 px-4 py-2 text-center text-sm font-semibold text-white"
        >
          {STRINGS.mock.timeUpBanner}
        </div>
      ) : fiveMinWarn ? (
        <div
          role="alert"
          className="flex items-center justify-center gap-2 bg-amber-500 px-4 py-2 text-center text-xs font-semibold text-slate-950 sm:text-sm"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{STRINGS.mock.fiveMinWarning}</span>
        </div>
      ) : null}

      {/* Exam Body + Desktop Palette Sidebar */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_292px]">
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand">
                {STRINGS.common.items} {session.currentIndex + 1}
              </Badge>
              <Badge>{STRINGS.common.questionTypes[currentQuestion.type]}</Badge>
            </div>
            <Button
              variant={isFlagged ? 'secondary' : 'outline'}
              size="sm"
              onClick={handleToggleFlag}
              aria-pressed={isFlagged}
            >
              <Flag className={cn('h-4 w-4', isFlagged && 'fill-amber-400 text-amber-500')} />
              <span>{isFlagged ? STRINGS.mock.flagged : STRINGS.mock.flagForReview}</span>
            </Button>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
            <QuestionRenderer
              question={currentQuestion}
              answer={session.answers[currentQuestion.id]}
              showShortcutHints
              onChange={handleAnswerChange}
            />
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <Button
              variant="outline"
              disabled={session.currentIndex === 0}
              onClick={() => handleJump(session.currentIndex - 1)}
            >
              <ArrowLeft className="h-4 w-4" />
              {STRINGS.common.previous}
            </Button>

            <p className="hidden text-xs text-ink-muted md:block">{STRINGS.mock.shortcutsHint}</p>

            {session.currentIndex < questions.length - 1 ? (
              <Button onClick={() => handleJump(session.currentIndex + 1)}>
                {STRINGS.common.next}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={(e) => {
                  submitReturnFocusRef.current = e.currentTarget;
                  setSubmitOpen(true);
                }}
              >
                <CheckCircle2 className="h-4 w-4" />
                {STRINGS.mock.submitExamCta}
              </Button>
            )}
          </div>
        </div>

        {/* Desktop Question Palette */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-ink">
              {STRINGS.mock.paletteTitle} ({answeredCount}/{questions.length})
            </h2>
            <QuestionPalette
              questions={questions}
              answers={session.answers}
              flaggedIds={session.flaggedIds}
              currentIndex={session.currentIndex}
              onSelect={handleJump}
            />
          </div>
        </aside>
      </div>

      {/* Mobile Slide-Up Question Palette (Radix Dialog for focus trap & backdrop dismiss) */}
      <Dialog open={paletteOpen} onOpenChange={setPaletteOpen}>
        <DialogContent
          title={`${STRINGS.mock.paletteTitle} (${answeredCount}/${questions.length})`}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            paletteBtnRef.current?.focus();
          }}
          className="bottom-0 left-0 right-0 top-auto max-h-[75vh] w-full max-w-none translate-x-0 translate-y-0 rounded-b-none rounded-t-3xl border-x-0 border-b-0 p-5 shadow-2xl lg:hidden"
        >
          <QuestionPalette
            questions={questions}
            answers={session.answers}
            flaggedIds={session.flaggedIds}
            currentIndex={session.currentIndex}
            onSelect={handleJump}
          />
        </DialogContent>
      </Dialog>

      {/* Confirm Submit Dialog */}
      <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
        <DialogContent
          title={STRINGS.mock.confirmSubmitTitle}
          description={STRINGS.mock.confirmSubmitDesc}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            const el = submitReturnFocusRef.current;
            if (el?.isConnected) el.focus();
          }}
        >
          {unansweredCount > 0 ? (
            <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              {STRINGS.mock.unansweredWarning} <strong>{unansweredCount}</strong>{' '}
              {STRINGS.common.items}
            </div>
          ) : null}
          {incompleteComplexCount > 0 ? (
            <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              {STRINGS.mock.incompleteComplexWarning(incompleteComplexCount)}
            </div>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSubmitOpen(false)}>
              {STRINGS.common.cancel}
            </Button>
            <Button onClick={() => void handleFinalizeSubmit()} disabled={submitting}>
              {STRINGS.mock.confirmSubmitBtn}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Exit Pause Dialog */}
      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogContent
          title={STRINGS.mock.exitMockTitle}
          description={STRINGS.mock.exitMockDesc}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            const el = exitReturnFocusRef.current;
            if (el?.isConnected) el.focus();
          }}
        >
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setExitOpen(false)}>
              {STRINGS.common.cancel}
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                if (sessionRef.current) {
                  await db.sessions.put(
                    flushItemTime({
                      ...sessionRef.current,
                      remainingSec: getLiveRemainingExact(),
                    }),
                  );
                }
                navigate('/mock');
              }}
            >
              {STRINGS.mock.exitMockBtn}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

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
