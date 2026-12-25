import * as React from 'react';
import { Link, useParams } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { AlertTriangle, ArrowLeft, Bookmark, CheckCircle2, Lightbulb, Type } from 'lucide-react';
import { QuestionRenderer, RichText } from '@/components/exam';
import { Badge, Button, Card, ErrorState, LoadingState } from '@/components/ui';
import { getBlueprint, loadExamContent } from '@/data/registry';
import { scoreQuestion } from '@/engine/scoring';
import { db, recordStudyActivityStreak } from '@/lib/db';
import type { Lesson, Question, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';

type KatexModule = typeof import('katex');
let katexPromise: Promise<KatexModule> | null = null;

function loadKatex(): Promise<KatexModule> {
  if (!katexPromise) {
    katexPromise = Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(
      ([mod]) => mod,
    );
  }
  return katexPromise;
}

const MARKDOWN_MATH_REGEX =
  /(```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\s)[^$\n]+?(?<!\s|\\)\$(?!\d))/g;
const HAS_MARKDOWN_MATH_REGEX = /\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\s)[^$\n]+?(?<!\s|\\)\$(?!\d)/;

function renderMarkdownWithMath(markdown: string, katexMod: KatexModule | null): string {
  const mathTokens: Array<{ token: string; expr: string; displayMode: boolean }> = [];

  const tokenized = katexMod
    ? markdown.replace(MARKDOWN_MATH_REGEX, (match) => {
        if (match.startsWith('`')) return match;
        const isDisplay = match.startsWith('$$') && match.endsWith('$$');
        const expr = (isDisplay ? match.slice(2, -2) : match.slice(1, -1)).trim();
        const token = `PREPPASSMATHTOKEN${mathTokens.length}END`;
        mathTokens.push({ token, expr, displayMode: isDisplay });
        return isDisplay ? `\n\n${token}\n\n` : token;
      })
    : markdown;

  const rawHtml = marked.parse(tokenized, { async: false });
  const safeHtml = DOMPurify.sanitize(typeof rawHtml === 'string' ? rawHtml : '');
  const wrappedTables = safeHtml
    .replace(/<table/g, '<div class="overflow-x-auto"><table')
    .replace(/<\/table>/g, '</table></div>');

  if (!katexMod || mathTokens.length === 0) {
    return wrappedTables;
  }

  let output = wrappedTables;
  for (const item of mathTokens) {
    const rendered = katexMod.default.renderToString(item.expr, {
      displayMode: item.displayMode,
      throwOnError: false,
      trust: false,
    });
    const replacement = item.displayMode
      ? `<div class="my-3 max-w-full overflow-x-auto overflow-y-hidden">${rendered}</div>`
      : rendered;
    output = output.replace(item.token, () => replacement);
  }
  return output;
}

export default function LessonReaderPage(): React.ReactElement {
  const { exam, lessonId } = useParams<{ exam: string; lessonId: string }>();
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const pushToast = useAppStore((s) => s.pushToast);

  const [lesson, setLesson] = React.useState<Lesson | null>(null);
  const [quizQuestions, setQuizQuestions] = React.useState<Question[]>([]);
  const [quizAnswers, setQuizAnswers] = React.useState<Record<string, QuestionAnswer>>({});
  const [quizSubmitted, setQuizSubmitted] = React.useState(false);
  const [isBookmarked, setIsBookmarked] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [katexMod, setKatexMod] = React.useState<KatexModule | null>(null);

  React.useEffect(() => {
    if (!lesson || !HAS_MARKDOWN_MATH_REGEX.test(lesson.bodyMarkdown)) return;
    let active = true;
    void loadKatex().then((mod) => {
      if (active) setKatexMod(mod);
    });
    return () => {
      active = false;
    };
  }, [lesson]);

  React.useEffect(() => {
    let active = true;
    async function load() {
      if (!exam || !lessonId) {
        setLoading(false);
        return;
      }
      try {
        const pack = await loadExamContent(exam);
        const found = pack.lessons.find((l) => l.id === lessonId) ?? null;
        const allQs = [...pack.practice, ...Object.values(pack.mocks).flatMap((m) => m.questions)];
        const checkQs = found
          ? found.checkQuizIds
              .map((id) => allQs.find((q) => q.id === id))
              .filter((q): q is Question => Boolean(q))
          : [];
        const [bm, prog] = await Promise.all([
          db.bookmarks.get(`lesson:${lessonId}`),
          db.lessonProgress.get(lessonId),
        ]);
        if (!active) return;
        setLesson(found);
        setQuizQuestions(checkQs);
        setIsBookmarked(Boolean(bm));
        setCompleted(Boolean(prog));
        setLoading(false);
      } catch {
        if (!active) return;
        setLesson(null);
        setQuizQuestions([]);
        setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [exam, lessonId]);

  const sanitizedHtml = React.useMemo(() => {
    if (!lesson) return '';
    return renderMarkdownWithMath(
      lesson.bodyMarkdown,
      HAS_MARKDOWN_MATH_REGEX.test(lesson.bodyMarkdown) ? katexMod : null,
    );
  }, [lesson, katexMod]);

  const toggleBookmark = async () => {
    if (!lesson) return;
    const key = `lesson:${lesson.id}`;
    if (isBookmarked) {
      await db.bookmarks.delete(key);
      setIsBookmarked(false);
    } else {
      await db.bookmarks.put({
        key,
        kind: 'lesson',
        targetId: lesson.id,
        exam: lesson.exam,
        titleTh: lesson.titleTh,
        createdAt: Date.now(),
      });
      setIsBookmarked(true);
    }
  };

  const handleMarkComplete = async (quizScore?: number, quizTotal?: number) => {
    if (!lesson) return;
    await db.lessonProgress.put({
      lessonId: lesson.id,
      exam: lesson.exam,
      completedAt: Date.now(),
      checkQuizScore: quizScore,
      checkQuizTotal: quizTotal,
    });
    await recordStudyActivityStreak();
    setCompleted(true);
    pushToast(STRINGS.learn.lessonCompletedToast, 'success');
  };

  const handleSubmitQuiz = async () => {
    setQuizSubmitted(true);
    let earned = 0;
    let possible = 0;
    for (const q of quizQuestions) {
      const res = scoreQuestion(q, quizAnswers[q.id]);
      earned += res.earned;
      possible += res.possible;
    }
    await handleMarkComplete(Number(earned.toFixed(1)), possible);
  };

  if (loading) return <LoadingState />;
  if (!lesson) {
    return <ErrorState message={STRINGS.learn.emptyLessons} />;
  }

  const bp = getBlueprint(lesson.exam);

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link to="/learn">
            <ArrowLeft className="h-4 w-4" />
            {STRINGS.common.back}
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={STRINGS.a11y.fontSizeGroup}
            className="flex items-center gap-1 rounded-xl border border-border bg-surface p-1"
          >
            <Type className="ml-1.5 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                aria-pressed={settings.fontSize === sz}
                onClick={() => void updateSettings({ fontSize: sz })}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2 text-xs font-semibold ${
                  settings.fontSize === sz
                    ? 'bg-brand-solid text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {sz === 'sm'
                  ? STRINGS.settings.fontSm
                  : sz === 'md'
                    ? STRINGS.settings.fontMd
                    : STRINGS.settings.fontLg}
              </button>
            ))}
          </div>

          <Button
            variant={isBookmarked ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => void toggleBookmark()}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? STRINGS.common.bookmarked : STRINGS.common.bookmark}
          </Button>
        </div>
      </div>

      {/* Header */}
      <Card>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {bp ? <Badge examAccent={bp.accentToken}>{bp.code}</Badge> : null}
          <Badge>
            {STRINGS.learn.estimatedRead} {lesson.estimatedMin} {STRINGS.common.minutes}
          </Badge>
          {completed ? (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" />
              {STRINGS.learn.completedBadge}
            </Badge>
          ) : null}
        </div>
        <h1 className="text-2xl font-bold text-ink">{lesson.titleTh}</h1>
        <p className="mt-2 text-sm text-ink-muted">
          <RichText text={lesson.summaryTh} />
        </p>
      </Card>

      {/* Key Takeaways & Common Traps */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <Lightbulb className="h-4 w-4" />
            {STRINGS.learn.keyTakeawaysTitle}
          </h2>
          <ul className="list-disc space-y-1.5 pl-4 text-sm text-ink">
            {lesson.keyTakeaways.map((t, i) => (
              <li key={i}>
                <RichText text={t} />
              </li>
            ))}
          </ul>
        </Card>

        <Card className="border-amber-200 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            {STRINGS.learn.commonTrapsTitle}
          </h2>
          <ul className="list-disc space-y-1.5 pl-4 text-sm text-ink">
            {lesson.commonTraps.map((t, i) => (
              <li key={i}>
                <RichText text={t} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Markdown Body */}
      <Card className="overflow-x-auto">
        <div
          className="reading-prose text-ink"
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      </Card>

      {/* Embedded Check Quiz */}
      {quizQuestions.length > 0 ? (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-ink">{STRINGS.learn.checkQuizTitle}</h2>
            <p className="text-sm text-ink-muted">{STRINGS.learn.checkQuizDesc}</p>
          </div>
          {quizQuestions.map((q, idx) => (
            <Card key={q.id} className="min-w-0 overflow-hidden">
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="brand">
                  {STRINGS.common.items} {idx + 1}/{quizQuestions.length}
                </Badge>
              </div>
              <QuestionRenderer
                question={q}
                answer={quizAnswers[q.id]}
                showFeedback={quizSubmitted}
                disabled={quizSubmitted}
                onChange={(ans) => setQuizAnswers((prev) => ({ ...prev, [q.id]: ans }))}
              />
            </Card>
          ))}
          {!quizSubmitted ? (
            <Button size="lg" onClick={() => void handleSubmitQuiz()} className="w-full sm:w-auto">
              {STRINGS.practice.checkAnswer}
            </Button>
          ) : null}
        </section>
      ) : !completed ? (
        <Button onClick={() => void handleMarkComplete()}>{STRINGS.learn.markComplete}</Button>
      ) : null}
    </article>
  );
}
