import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Clock, Layers, Play, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { Badge, Button, Card, CardHeader, CardTitle } from '@/components/ui';
import { MOCK_CATALOG } from '@/data/mockCatalog';
import {
  getAllBlueprints,
  getBlueprint,
  loadExamContent,
  loadMultipleExamContents,
} from '@/data/registry';
import {
  createCombinedTgatSession,
  createMockSession,
  sampleCustomQuestions,
} from '@/engine/session';
import { computeRemainingSeconds } from '@/engine/timer';
import { db } from '@/lib/db';
import type { ExamCategory, ExamId, ExamSessionRecord } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, formatDurationClock, getExamAccentClasses } from '@/lib/utils';

export default function MockHubPage(): React.ReactElement {
  const navigate = useNavigate();
  const pushToast = useAppStore((s) => s.pushToast);
  const blueprints = React.useMemo(() => getAllBlueprints(), []);

  const [inProgress, setInProgress] = React.useState<ExamSessionRecord[]>([]);
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | ExamCategory>('all');

  // Custom mock builder state
  const [customExam, setCustomExam] = React.useState<ExamId>('tgat1');
  const [customCount, setCustomCount] = React.useState(10);
  const [customTimeMin, setCustomTimeMin] = React.useState(15);

  React.useEffect(() => {
    let active = true;
    void db.sessions
      .where('status')
      .equals('in_progress')
      .toArray()
      .then((activeSessions) => {
        if (!active) return;
        setInProgress(activeSessions.sort((a, b) => b.lastSavedAt - a.lastSavedAt));
      });
    return () => {
      active = false;
    };
  }, []);

  const handleStartCuratedMock = async (exam: ExamId, mockId: string) => {
    const bp = getBlueprint(exam);
    const pack = await loadExamContent(exam);
    const mockSet = pack.mocks[mockId];
    if (!bp || !mockSet || mockSet.questions.length === 0) {
      pushToast(STRINGS.practice.noItemsFound, 'warning');
      return;
    }
    const session = createMockSession({
      blueprint: bp,
      titleTh: mockSet.titleTh,
      questions: mockSet.questions,
      mockSetId: mockSet.id,
      mode: 'mock',
    });
    await db.sessions.put(session);
    navigate(`/mock/run/${session.id}`);
  };

  const handleStartCombinedTgat = async () => {
    const tgatPacks = await loadMultipleExamContents(['tgat1', 'tgat2', 'tgat3']);
    const { session, questions } = createCombinedTgatSession(
      tgatPacks,
      STRINGS.mock.combinedTgatTitle,
    );
    if (questions.length === 0) {
      pushToast(STRINGS.practice.noItemsFound, 'warning');
      return;
    }
    await db.sessions.put(session);
    navigate(`/mock/run/${session.id}`);
  };

  const handleStartFullTpat1 = async () => {
    const bp = getBlueprint('tpat1');
    const pack = await loadExamContent('tpat1');
    const firstMock = Object.values(pack.mocks)[0];
    const questions = firstMock?.questions.length ? firstMock.questions : pack.practice;
    if (!bp || questions.length === 0) {
      pushToast(STRINGS.practice.noItemsFound, 'warning');
      return;
    }
    const session = createMockSession({
      blueprint: bp,
      titleTh: STRINGS.mock.combinedTpat1Title,
      questions,
      mockSetId: firstMock?.id,
      mode: 'mock',
    });
    await db.sessions.put(session);
    navigate(`/mock/run/${session.id}`);
  };

  const handleStartCustomMock = async () => {
    const bp = getBlueprint(customExam);
    const pack = await loadExamContent(customExam);
    const pool =
      pack.practice.length > 0
        ? pack.practice
        : Object.values(pack.mocks).flatMap((m) => m.questions);
    if (!bp || pool.length === 0) {
      pushToast(STRINGS.practice.noItemsFound, 'warning');
      return;
    }
    const sampled = sampleCustomQuestions(pool, customCount);
    const session = createMockSession({
      blueprint: bp,
      titleTh: `${bp.code} (${STRINGS.mock.customTab})`,
      questions: sampled,
      timeLimitMin: customTimeMin,
      mode: 'custom-mock',
    });
    await db.sessions.put(session);
    navigate(`/mock/run/${session.id}`);
  };

  const anyNotCoverageReady = blueprints.some((b) => !b.coverageReady);
  const filteredBlueprints = React.useMemo(
    () =>
      categoryFilter === 'all'
        ? blueprints
        : blueprints.filter((bp) => bp.category === categoryFilter),
    [blueprints, categoryFilter],
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink">{STRINGS.mock.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{STRINGS.mock.subtitle}</p>
      </header>

      {anyNotCoverageReady ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          {STRINGS.mock.seedNotice}
        </div>
      ) : null}

      {/* Resume active sessions */}
      {inProgress.length > 0 ? (
        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-brand">{STRINGS.dashboard.continueTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {inProgress.map((sess) => (
              <Card key={sess.id} className="min-w-0 border-brand/40 bg-brand-soft/25">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{sess.titleTh}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {Object.keys(sess.answers).length}/{sess.questionIds.length}{' '}
                      {STRINGS.common.items}
                      {sess.remainingSec !== null
                        ? ` • ${formatDurationClock(
                            computeRemainingSeconds(sess.remainingSec, sess.lastSavedAt),
                          )}`
                        : ''}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="w-full shrink-0 sm:w-auto"
                    onClick={() => navigate(`/mock/run/${sess.id}`)}
                  >
                    <RotateCcw className="h-4 w-4" />
                    {STRINGS.common.resume}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <Tabs.Root defaultValue="curated" className="space-y-4">
        <Tabs.List
          aria-label={STRINGS.mock.title}
          className="flex flex-wrap gap-2 rounded-2xl border border-border bg-surface p-1.5"
        >
          <Tabs.Trigger
            value="curated"
            className="min-h-[44px] flex-1 rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.mock.curatedTab}
          </Tabs.Trigger>
          <Tabs.Trigger
            value="combined"
            className="min-h-[44px] flex-1 rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.mock.combinedTab}
          </Tabs.Trigger>
          <Tabs.Trigger
            value="custom"
            className="min-h-[44px] flex-1 rounded-xl px-3 py-2 text-xs font-semibold text-ink-muted transition data-[state=active]:bg-brand-solid data-[state=active]:text-white sm:text-sm"
          >
            {STRINGS.mock.customTab}
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="curated" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['all', 'tgat', 'tpat', 'alevel'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  'min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition',
                  categoryFilter === cat
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {STRINGS.categories[cat]}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredBlueprints.map((bp) => {
              const mockList = MOCK_CATALOG.filter((m) => m.exam === bp.exam);
              const accent = getExamAccentClasses(bp.accentToken);

              return (
                <Card key={bp.exam} className={cn('min-w-0 border-l-4', accent.border)}>
                  <CardHeader>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge examAccent={bp.accentToken}>{bp.code}</Badge>
                        {!bp.coverageReady ? (
                          <Badge variant="warning">{STRINGS.mock.seedBadge}</Badge>
                        ) : null}
                      </div>
                      <CardTitle className="mt-2">{bp.titleTh}</CardTitle>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {STRINGS.mock.blueprintLabel}: {bp.totalItems} {STRINGS.common.items} •{' '}
                        {bp.totalTimeMin} {STRINGS.common.minutes} • {bp.maxScore}{' '}
                        {STRINGS.common.points}
                      </p>
                    </div>
                  </CardHeader>

                  {mockList.length === 0 ? (
                    <p className="text-xs text-ink-muted">{STRINGS.practice.noItemsFound}</p>
                  ) : (
                    <div className="space-y-2.5">
                      {mockList.map((m) => {
                        return (
                          <div
                            key={m.id}
                            className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-3 sm:flex-row sm:items-center"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-ink">{m.titleTh}</p>
                              <p className="text-xs text-ink-muted">
                                {bp.coverageReady
                                  ? `${bp.totalItems} ${STRINGS.common.items} • ${m.descriptionTh}`
                                  : m.descriptionTh}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => void handleStartCuratedMock(bp.exam, m.id)}
                            >
                              <Play className="h-4 w-4" />
                              {STRINGS.mock.startMockCta}
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </Tabs.Content>

        <Tabs.Content value="combined" className="grid gap-4 md:grid-cols-2">
          <Card className="border-l-4 border-l-brand">
            <CardHeader>
              <div>
                <Badge variant="brand">
                  <Layers className="h-3 w-3" />
                  180 {STRINGS.common.minutes}
                </Badge>
                <CardTitle className="mt-2">{STRINGS.mock.combinedTgatTitle}</CardTitle>
              </div>
            </CardHeader>
            <p className="mb-4 text-sm text-ink-muted">{STRINGS.mock.combinedTgatDesc}</p>
            <Button onClick={() => void handleStartCombinedTgat()}>
              <Play className="h-4 w-4" />
              {STRINGS.mock.startMockCta}
            </Button>
          </Card>

          <Card className="border-l-4 border-l-rose-600">
            <CardHeader>
              <div>
                <Badge examAccent="rose">
                  <Clock className="h-3 w-3" />
                  195 {STRINGS.common.minutes}
                </Badge>
                <CardTitle className="mt-2">{STRINGS.mock.combinedTpat1Title}</CardTitle>
              </div>
            </CardHeader>
            <p className="mb-4 text-sm text-ink-muted">{STRINGS.mock.combinedTpat1Desc}</p>
            <Button onClick={() => void handleStartFullTpat1()}>
              <Play className="h-4 w-4" />
              {STRINGS.mock.startMockCta}
            </Button>
          </Card>
        </Tabs.Content>

        <Tabs.Content value="custom">
          <Card className="max-w-xl">
            <CardHeader>
              <div>
                <Badge variant="brand">
                  <Sparkles className="h-3 w-3" />
                  {STRINGS.mock.customTab}
                </Badge>
                <CardTitle className="mt-2">{STRINGS.mock.customBuilderTitle}</CardTitle>
                <p className="mt-1 text-sm text-ink-muted">{STRINGS.mock.customBuilderDesc}</p>
              </div>
            </CardHeader>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-ink">
                {STRINGS.mock.customExamLabel}
                <select
                  value={customExam}
                  onChange={(e) => setCustomExam(e.target.value as ExamId)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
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

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-ink">
                  {STRINGS.mock.customCountLabel}
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={customCount}
                    onChange={(e) => setCustomCount(Math.max(1, Number(e.target.value)))}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                  />
                </label>

                <label className="block text-sm font-medium text-ink">
                  {STRINGS.mock.customTimeLabel}
                  <input
                    type="number"
                    min={1}
                    max={240}
                    value={customTimeMin}
                    onChange={(e) => setCustomTimeMin(Math.max(1, Number(e.target.value)))}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                  />
                </label>
              </div>

              <Button onClick={() => void handleStartCustomMock()} className="w-full sm:w-auto">
                <Shuffle className="h-4 w-4" />
                {STRINGS.mock.startCustomCta}
              </Button>
            </div>
          </Card>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
