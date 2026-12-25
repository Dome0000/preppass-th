import * as React from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Bookmark, BookOpen, CheckCircle2, Play, RotateCcw, Search, Trash2 } from 'lucide-react';
import { QuestionRenderer } from '@/components/exam';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  EmptyState,
  LoadingState,
} from '@/components/ui';
import {
  getBlueprint,
  loadAllExamContents,
  loadAllExamLessons,
  loadMultipleExamContents,
  type ExamContentPack,
} from '@/data/registry';
import { isQuestionAnswered, scoreQuestion } from '@/engine/scoring';
import { isSrsCardDue, reviewSrsCard } from '@/engine/srs';
import { db, recordStudyActivityStreak } from '@/lib/db';
import type {
  BookmarkRecord,
  ExamId,
  Lesson,
  Question,
  QuestionAnswer,
  SrsCardRecord,
} from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';

function buildQuestionMap(packs: Iterable<ExamContentPack>): Map<string, Question> {
  const qMap = new Map<string, Question>();
  for (const pack of packs) {
    for (const q of pack.practice) qMap.set(q.id, q);
    for (const m of Object.values(pack.mocks)) {
      for (const q of m.questions) qMap.set(q.id, q);
    }
  }
  return qMap;
}

export default function ReviewPage(): React.ReactElement {
  const pushToast = useAppStore((s) => s.pushToast);

  const [loading, setLoading] = React.useState(true);
  const [packs, setPacks] = React.useState<ExamContentPack[]>([]);
  const [lessons, setLessons] = React.useState<Lesson[]>([]);
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [srsCards, setSrsCards] = React.useState<SrsCardRecord[]>([]);
  const [bookmarks, setBookmarks] = React.useState<BookmarkRecord[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Active SRS drill state
  const [activeQueue, setActiveQueue] = React.useState<SrsCardRecord[] | null>(null);
  const [queueIndex, setQueueIndex] = React.useState(0);
  const [activeAnswer, setActiveAnswer] = React.useState<QuestionAnswer | undefined>();
  const [checked, setChecked] = React.useState(false);

  const packCacheRef = React.useRef(new Map<string, ExamContentPack>());

  const ensurePacks = React.useCallback(
    async (exams: ExamId[]): Promise<Map<string, ExamContentPack>> => {
      const missing = Array.from(new Set(exams)).filter((e) => !packCacheRef.current.has(e));
      if (missing.length > 0) {
        const loaded = await loadMultipleExamContents(missing);
        for (const p of loaded) packCacheRef.current.set(p.exam, p);
        setPacks(Array.from(packCacheRef.current.values()));
      }
      return packCacheRef.current;
    },
    [],
  );

  const loadData = React.useCallback(async () => {
    const [cards, bms] = await Promise.all([
      db.srsCards.toArray(),
      db.bookmarks.orderBy('createdAt').reverse().toArray(),
    ]);
    setSrsCards(cards);
    setBookmarks(bms);
    setLoading(false);
    if (cards.length > 0) {
      await ensurePacks(cards.map((c) => c.exam));
    }
  }, [ensurePacks]);

  React.useEffect(() => {
    void loadData().catch(() => setLoading(false));
  }, [loadData]);

  const ensureSearchContent = React.useCallback(async () => {
    setSearchLoading(true);
    try {
      const [allPacks, allLessons] = await Promise.all([
        loadAllExamContents(),
        loadAllExamLessons(),
      ]);
      for (const p of allPacks) packCacheRef.current.set(p.exam, p);
      setPacks(Array.from(packCacheRef.current.values()));
      setLessons(allLessons);
    } catch {
      // Keep partial content; search simply shows what is available.
    }
    setSearchLoading(false);
  }, []);

  const { questionMap, allQuestions } = React.useMemo(() => {
    const qMap = buildQuestionMap(packs);
    return { questionMap: qMap, allQuestions: Array.from(qMap.values()) };
  }, [packs]);

  const dueCards = React.useMemo(() => srsCards.filter((c) => isSrsCardDue(c)), [srsCards]);

  const handleStartSrs = async (cardsToRun: SrsCardRecord[]) => {
    const packMap = await ensurePacks(cardsToRun.map((c) => c.exam));
    const qMap = buildQuestionMap(packMap.values());
    const valid = cardsToRun.filter((c) => qMap.has(c.questionId));
    if (valid.length === 0) return;
    setActiveQueue(valid);
    setQueueIndex(0);
    setActiveAnswer(undefined);
    setChecked(false);
  };

  const handleCheckSrs = async () => {
    if (!activeQueue) return;
    const card = activeQueue[queueIndex];
    const q = card ? questionMap.get(card.questionId) : undefined;
    if (!card || !q) return;

    const bp = getBlueprint(q.exam);
    const result = scoreQuestion(q, activeAnswer, {
      wrongCodePenaltyRatio: bp?.linkageScoring?.wrongCodePenaltyRatio ?? 0.25,
    });
    const updatedCard = reviewSrsCard(card, result.isFullCredit, Date.now());
    await db.srsCards.put(updatedCard);
    await recordStudyActivityStreak();
    setChecked(true);
    pushToast(
      result.isFullCredit ? STRINGS.review.srsPromoted : STRINGS.review.srsReset,
      result.isFullCredit ? 'success' : 'warning',
    );
  };

  const handleNextSrs = async () => {
    if (!activeQueue) return;
    if (queueIndex + 1 < activeQueue.length) {
      setQueueIndex((i) => i + 1);
      setActiveAnswer(undefined);
      setChecked(false);
    } else {
      setActiveQueue(null);
      await loadData();
    }
  };

  const handleRemoveBookmark = async (key: string) => {
    await db.bookmarks.delete(key);
    setBookmarks((prev) => prev.filter((b) => b.key !== key));
  };

  const activeCard = activeQueue ? activeQueue[queueIndex] : undefined;
  const activeQ = activeCard
    ? (questionMap.get(activeCard.questionId) ??
      buildQuestionMap(packCacheRef.current.values()).get(activeCard.questionId))
    : undefined;

  React.useEffect(() => {
    if (activeQueue && (!activeCard || !activeQ)) {
      setActiveQueue(null);
    }
  }, [activeQueue, activeCard, activeQ]);

  React.useEffect(() => {
    if (activeQueue) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeQueue, queueIndex]);

  if (loading) return <LoadingState />;

  // Active SRS Runner View
  if (activeQueue) {
    if (!activeCard || !activeQ) {
      return <LoadingState />;
    }
    const currentCard = activeCard;
    const currentQ = activeQ;

    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setActiveQueue(null);
              void loadData();
            }}
          >
            {STRINGS.common.back}
          </Button>
          <div className="flex items-center gap-2">
            <Badge variant="brand">
              {STRINGS.review.boxLabel} {currentCard.box}
            </Badge>
            <Badge>
              {queueIndex + 1} / {activeQueue.length}
            </Badge>
          </div>
        </div>

        <div className="sr-only" aria-live="polite" role="status">
          {STRINGS.a11y.questionChanged(
            queueIndex + 1,
            activeQueue.length,
            STRINGS.common.questionTypes[currentQ.type],
          )}
        </div>

        <Card>
          <QuestionRenderer
            question={currentQ}
            answer={activeAnswer}
            showFeedback={checked}
            disabled={checked}
            onChange={setActiveAnswer}
          />
        </Card>

        <div className="flex justify-end">
          {!checked ? (
            <Button
              size="lg"
              disabled={!isQuestionAnswered(currentQ, activeAnswer)}
              onClick={() => void handleCheckSrs()}
            >
              <CheckCircle2 className="h-4 w-4" />
              {STRINGS.practice.checkAnswer}
            </Button>
          ) : (
            <Button size="lg" onClick={() => void handleNextSrs()}>
              {STRINGS.common.next}
            </Button>
          )}
        </div>
      </div>
    );
  }

  // Global search results
  const qLower = searchQuery.trim().toLowerCase();
  const matchedLessons = qLower
    ? lessons.filter(
        (l) =>
          l.titleTh.toLowerCase().includes(qLower) ||
          l.summaryTh.toLowerCase().includes(qLower) ||
          l.topic.toLowerCase().includes(qLower),
      )
    : [];
  const matchedQuestions = qLower
    ? allQuestions
        .filter((q) => {
          const text =
            q.type === 'passage-group'
              ? q.stimulus.body
              : q.type === 'linkage'
                ? q.passageTitle
                : q.type === 'complex-mcq'
                  ? `${q.stem} ${q.statements.map((s) => s.text).join(' ')}`
                  : q.stem;
          return (
            text.toLowerCase().includes(qLower) ||
            q.topic.toLowerCase().includes(qLower) ||
            q.subtopic.toLowerCase().includes(qLower) ||
            q.tags.some((t) => t.toLowerCase().includes(qLower))
          );
        })
        .slice(0, 20)
    : [];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-balance text-2xl font-bold text-ink">{STRINGS.review.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{STRINGS.review.subtitle}</p>
      </header>

      <Tabs.Root
        defaultValue="srs"
        className="space-y-4"
        onValueChange={(value) => {
          if (value === 'search') void ensureSearchContent();
        }}
      >
        <Tabs.List
          aria-label={STRINGS.review.title}
          className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-surface p-1.5 sm:grid-cols-4"
        >
          <Tabs.Trigger
            value="srs"
            className="min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.review.tabSrs} ({dueCards.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="mistakes"
            className="min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.review.tabMistakes} ({srsCards.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="bookmarks"
            className="min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.review.tabBookmarks} ({bookmarks.length})
          </Tabs.Trigger>
          <Tabs.Trigger
            value="search"
            className="min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.review.tabSearch}
          </Tabs.Trigger>
        </Tabs.List>

        {/* SRS Tab */}
        <Tabs.Content value="srs" className="space-y-4">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {([1, 2, 3, 4, 5] as const).map((box) => {
              const count = srsCards.filter((c) => c.box === box).length;
              return (
                <Card key={box} className="p-3 text-center">
                  <p className="whitespace-nowrap text-xs font-semibold text-ink-muted">
                    {STRINGS.review.boxLabel} {box}
                  </p>
                  <p className="mt-1 text-xl font-bold text-brand">{count}</p>
                  <p className="whitespace-nowrap text-xs text-ink-muted">
                    {STRINGS.review.boxIntervals[box - 1]}
                  </p>
                </Card>
              );
            })}
          </div>

          {dueCards.length > 0 ? (
            <Card className="flex flex-col items-start justify-between gap-4 border-brand/30 bg-brand-soft/30 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-brand">
                  {STRINGS.review.dueNow}: {dueCards.length} {STRINGS.common.items}
                </p>
                <p className="text-xs text-ink-muted">{STRINGS.review.subtitle}</p>
              </div>
              <Button onClick={() => void handleStartSrs(dueCards)}>
                <Play className="h-4 w-4" />
                {STRINGS.review.startSrsCta}
              </Button>
            </Card>
          ) : (
            <EmptyState
              title={STRINGS.review.noSrsDue}
              icon={<RotateCcw className="h-6 w-6" />}
              action={
                srsCards.length > 0 ? (
                  <Button variant="outline" onClick={() => void handleStartSrs(srsCards)}>
                    {STRINGS.review.reviewAllMistakes} ({srsCards.length} {STRINGS.common.items})
                  </Button>
                ) : undefined
              }
            />
          )}
        </Tabs.Content>

        {/* Mistake Notebook Tab */}
        <Tabs.Content value="mistakes" className="space-y-3">
          {srsCards.length === 0 ? (
            <EmptyState title={STRINGS.review.noMistakes} />
          ) : (
            srsCards.map((card) => {
              const q = questionMap.get(card.questionId);
              return (
                <Card
                  key={card.questionId}
                  className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="brand">{card.exam.toUpperCase()}</Badge>
                      <Badge>
                        {STRINGS.review.boxLabel} {card.box}
                      </Badge>
                      <Badge variant="warning">
                        {STRINGS.review.wrongCountPrefix} {card.wrongCount}{' '}
                        {STRINGS.review.timesUnit}
                      </Badge>
                    </div>
                    <p className="mt-1.5 truncate text-sm font-semibold text-ink">
                      {q
                        ? q.type === 'passage-group'
                          ? (q.stimulus.title ?? q.topic)
                          : q.type === 'linkage'
                            ? q.passageTitle
                            : q.stem
                        : card.questionId}
                    </p>
                  </div>
                  {q ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="shrink-0 whitespace-nowrap"
                      onClick={() => void handleStartSrs([card])}
                    >
                      <RotateCcw className="h-4 w-4" />
                      {STRINGS.review.retryOneCta}
                    </Button>
                  ) : null}
                </Card>
              );
            })
          )}
        </Tabs.Content>

        {/* Bookmarks Tab */}
        <Tabs.Content value="bookmarks" className="space-y-3">
          {bookmarks.length === 0 ? (
            <EmptyState
              title={STRINGS.review.noBookmarks}
              icon={<Bookmark className="h-6 w-6" />}
            />
          ) : (
            bookmarks.map((bm) => (
              <Card key={bm.key} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="brand">{bm.exam.toUpperCase()}</Badge>
                    <Badge>{bm.kind === 'lesson' ? STRINGS.nav.learn : STRINGS.nav.practice}</Badge>
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-ink">{bm.titleTh}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {bm.kind === 'lesson' ? (
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/learn/${bm.exam}/${bm.targetId}`}>{STRINGS.common.start}</Link>
                    </Button>
                  ) : (
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/practice?exam=${bm.exam}`}>{STRINGS.nav.practice}</Link>
                    </Button>
                  )}
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`${STRINGS.a11y.removeBookmark} ${bm.titleTh}`}
                    onClick={() => void handleRemoveBookmark(bm.key)}
                  >
                    <Trash2 className="h-4 w-4 text-rose-500" />
                  </Button>
                </div>
              </Card>
            ))
          )}
        </Tabs.Content>

        {/* Search Tab */}
        <Tabs.Content value="search" className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={STRINGS.common.searchPlaceholder}
              aria-label={STRINGS.common.searchPlaceholder}
              className="min-h-[48px] w-full rounded-xl border border-border bg-surface pl-10 pr-4 text-sm text-ink"
            />
          </div>

          {qLower && searchLoading ? (
            <LoadingState />
          ) : !qLower ? (
            <EmptyState
              title={STRINGS.review.tabSearch}
              description={STRINGS.review.searchEmptyPrompt}
              icon={<Search className="h-6 w-6" />}
            />
          ) : matchedLessons.length === 0 && matchedQuestions.length === 0 ? (
            <EmptyState title={STRINGS.review.searchNoResult} />
          ) : (
            <div className="space-y-4">
              {matchedLessons.length > 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-brand" />
                      {STRINGS.nav.learn} ({matchedLessons.length})
                    </CardTitle>
                  </CardHeader>
                  <div className="space-y-2">
                    {matchedLessons.map((l) => (
                      <Link
                        key={l.id}
                        to={`/learn/${l.exam}/${l.id}`}
                        className="block rounded-xl border border-border p-3 hover:border-brand"
                      >
                        <p className="text-sm font-semibold text-ink">{l.titleTh}</p>
                        <p className="text-xs text-ink-muted">{l.summaryTh}</p>
                      </Link>
                    ))}
                  </div>
                </Card>
              ) : null}

              {matchedQuestions.length > 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {STRINGS.nav.practice} ({matchedQuestions.length})
                    </CardTitle>
                  </CardHeader>
                  <div className="space-y-2">
                    {matchedQuestions.map((q) => (
                      <div
                        key={q.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                      >
                        <div className="min-w-0">
                          <Badge variant="brand">{q.exam.toUpperCase()}</Badge>
                          <p className="mt-1 truncate text-sm text-ink">
                            {q.type === 'passage-group'
                              ? (q.stimulus.title ?? q.stimulus.body.slice(0, 80))
                              : q.type === 'linkage'
                                ? q.passageTitle
                                : q.stem}
                          </p>
                        </div>
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="shrink-0 whitespace-nowrap"
                        >
                          <Link to={`/practice?exam=${q.exam}`}>{STRINGS.nav.practice}</Link>
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              ) : null}
            </div>
          )}
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
