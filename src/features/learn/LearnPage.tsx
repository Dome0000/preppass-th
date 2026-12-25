import * as React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, Search } from 'lucide-react';
import { Badge, Card, CardHeader, CardTitle, EmptyState, LoadingState } from '@/components/ui';
import { getAllBlueprints, loadAllExamLessons } from '@/data/registry';
import { db } from '@/lib/db';
import type { ExamCategory, Lesson, LessonProgressRecord } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn, getExamAccentClasses } from '@/lib/utils';

export default function LearnPage(): React.ReactElement {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialExam = searchParams.get('exam') ?? 'all';
  const blueprints = React.useMemo(() => getAllBlueprints(), []);
  const initialCategory: 'all' | ExamCategory = React.useMemo(() => {
    if (initialExam === 'all') return 'all';
    return blueprints.find((b) => b.exam === initialExam)?.category ?? 'all';
  }, [initialExam, blueprints]);

  const [selectedCategory, setSelectedCategory] = React.useState<'all' | ExamCategory>(
    initialCategory,
  );
  const [selectedExam, setSelectedExam] = React.useState(initialExam);
  const [query, setQuery] = React.useState('');
  const [lessons, setLessons] = React.useState<Lesson[]>([]);
  const [progress, setProgress] = React.useState<Record<string, LessonProgressRecord>>({});
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    void Promise.all([loadAllExamLessons(), db.lessonProgress.toArray()])
      .then(([loadedLessons, progList]) => {
        if (!active) return;
        setLessons(loadedLessons);
        const map: Record<string, LessonProgressRecord> = {};
        for (const p of progList) map[p.lessonId] = p;
        setProgress(map);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectCategory = (cat: 'all' | ExamCategory) => {
    setSelectedCategory(cat);
    if (selectedExam !== 'all') {
      const bp = blueprints.find((b) => b.exam === selectedExam);
      if (cat !== 'all' && bp?.category !== cat) {
        setSelectedExam('all');
        searchParams.delete('exam');
        setSearchParams(searchParams, { replace: true });
      }
    }
  };

  const handleSelectExam = (exam: string) => {
    setSelectedExam(exam);
    if (exam === 'all') searchParams.delete('exam');
    else searchParams.set('exam', exam);
    setSearchParams(searchParams, { replace: true });
  };

  const categoryBlueprints = React.useMemo(
    () =>
      selectedCategory === 'all'
        ? blueprints
        : blueprints.filter((bp) => bp.category === selectedCategory),
    [blueprints, selectedCategory],
  );

  const allLessons = lessons;
  const filtered = allLessons.filter((lesson) => {
    if (selectedExam !== 'all' && lesson.exam !== selectedExam) return false;
    if (selectedCategory !== 'all') {
      const bp = blueprints.find((b) => b.exam === lesson.exam);
      if (bp?.category !== selectedCategory) return false;
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        lesson.titleTh.toLowerCase().includes(q) ||
        lesson.summaryTh.toLowerCase().includes(q) ||
        lesson.topic.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink">{STRINGS.learn.title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{STRINGS.learn.subtitle}</p>
      </header>

      {/* Category tabs + search */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(['all', 'tgat', 'tpat', 'alevel'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => handleSelectCategory(cat)}
                className={cn(
                  'min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition',
                  selectedCategory === cat
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {STRINGS.categories[cat]}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={STRINGS.common.searchPlaceholder}
              aria-label={STRINGS.common.searchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-border bg-surface pl-9 pr-3 text-sm text-ink"
            />
          </div>
        </div>

        {/* Exam pills within active category */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selectedExam === 'all'}
            onClick={() => handleSelectExam('all')}
            className={cn(
              'min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition',
              selectedExam === 'all'
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-border bg-surface text-ink-muted hover:text-ink',
            )}
          >
            {STRINGS.common.all}
          </button>
          {categoryBlueprints.map((bp) => (
            <button
              key={bp.exam}
              type="button"
              aria-pressed={selectedExam === bp.exam}
              onClick={() => handleSelectExam(bp.exam)}
              className={cn(
                'min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition',
                selectedExam === bp.exam
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-border bg-surface text-ink-muted hover:text-ink',
              )}
            >
              {bp.code}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <LoadingState />
      ) : filtered.length === 0 ? (
        <EmptyState title={STRINGS.learn.emptyLessons} icon={<BookOpen className="h-6 w-6" />} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((lesson) => {
            const bp = blueprints.find((b) => b.exam === lesson.exam);
            const accent = bp ? getExamAccentClasses(bp.accentToken) : undefined;
            const done = progress[lesson.id];

            return (
              <Link
                key={lesson.id}
                to={`/learn/${lesson.exam}/${lesson.id}`}
                className="group block"
              >
                <Card
                  className={cn(
                    'h-full border-l-4 transition group-hover:border-brand/60 group-hover:shadow-md',
                    accent?.border,
                  )}
                >
                  <CardHeader>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {bp ? <Badge examAccent={bp.accentToken}>{bp.code}</Badge> : null}
                        <Badge>
                          <Clock className="h-3 w-3" />
                          {lesson.estimatedMin} {STRINGS.common.minutes}
                        </Badge>
                        {done ? (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3 w-3" />
                            {STRINGS.learn.completedBadge}
                          </Badge>
                        ) : null}
                      </div>
                      <CardTitle className="group-hover:text-brand">{lesson.titleTh}</CardTitle>
                    </div>
                  </CardHeader>
                  <p className="text-sm text-ink-muted">{lesson.summaryTh}</p>
                  {done && done.checkQuizTotal ? (
                    <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {STRINGS.learn.quizScoreLabel}: {done.checkQuizScore}/{done.checkQuizTotal}
                    </p>
                  ) : null}
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
