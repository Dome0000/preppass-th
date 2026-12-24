import * as React from 'react';
import { Ban, GitBranch, Plus, Trash2 } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import type { LinkageLink, LinkageQuestion, QuestionAnswer } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { cn } from '@/lib/utils';

const MARKER_REGEX = /\[\[(\d{2}):([^\]]+)\]\]/g;

function formatLinkCode(link: LinkageLink): string {
  return `${link.target}${link.relation}`;
}

function LinkageDiagram({
  question,
  userLinks,
}: {
  question: LinkageQuestion;
  userLinks: Record<string, LinkageLink[]>;
}): React.ReactElement {
  const n = question.statements.length;
  const cx = 240;
  const cy = 190;
  const radius = Math.min(145, 70 + n * 7);

  const positions = new Map<string, { x: number; y: number }>();
  question.statements.forEach((st, idx) => {
    const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
    positions.set(st.code, {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    });
  });

  type Edge = {
    from: string;
    to: string;
    relation: 'A' | 'D' | 'F';
    status: 'correct' | 'missed' | 'wrong';
  };
  const edges: Edge[] = [];

  for (const st of question.statements) {
    const expected = (question.answerKey[st.code] ?? []).filter((l) => l.target !== '99');
    const given = (userLinks[st.code] ?? []).filter((l) => l.target !== '99');
    const expectedSet = new Set(expected.map(formatLinkCode));
    const givenSet = new Set(given.map(formatLinkCode));

    for (const l of expected) {
      if (l.relation === 'H') continue;
      const key = formatLinkCode(l);
      edges.push({
        from: st.code,
        to: l.target,
        relation: l.relation,
        status: givenSet.has(key) ? 'correct' : 'missed',
      });
    }
    for (const l of given) {
      if (l.relation === 'H') continue;
      const key = formatLinkCode(l);
      if (!expectedSet.has(key)) {
        edges.push({
          from: st.code,
          to: l.target,
          relation: l.relation,
          status: 'wrong',
        });
      }
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <GitBranch className="h-4 w-4 text-brand" />
          {STRINGS.linkage.diagramTitle}
        </h4>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-4 rounded bg-emerald-600" />
            {STRINGS.linkage.legendCorrect}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
            <span className="h-2 w-4 rounded bg-amber-500" />
            {STRINGS.linkage.legendMissed}
          </span>
          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
            <span className="h-2 w-4 rounded bg-rose-600" />
            {STRINGS.linkage.legendWrong}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 480 380"
          className="mx-auto h-auto w-full max-w-[480px]"
          role="img"
          aria-label={STRINGS.linkage.diagramTitle}
        >
          <defs>
            <marker
              id="arrow-correct"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="#059669" />
            </marker>
            <marker
              id="arrow-missed"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="#D97706" />
            </marker>
            <marker
              id="arrow-wrong"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="#E11D48" />
            </marker>
          </defs>

          {edges.map((edge, idx) => {
            const p1 = positions.get(edge.from);
            const p2 = positions.get(edge.to);
            if (!p1 || !p2) return null;
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const pad = 20;
            const x1 = p1.x + (dx / len) * pad;
            const y1 = p1.y + (dy / len) * pad;
            const x2 = p2.x - (dx / len) * (pad + 4);
            const y2 = p2.y - (dy / len) * (pad + 4);
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;

            const stroke =
              edge.status === 'correct'
                ? '#059669'
                : edge.status === 'missed'
                  ? '#D97706'
                  : '#E11D48';

            return (
              <g key={`${edge.from}-${edge.to}-${edge.relation}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={2}
                  strokeDasharray={
                    edge.relation === 'F' ? '5 4' : edge.relation === 'D' ? '2 3' : undefined
                  }
                  markerEnd={`url(#arrow-${edge.status})`}
                />
                <circle cx={mx} cy={my} r={9} fill="#FFFFFF" stroke={stroke} strokeWidth={1.2} />
                <text
                  x={mx}
                  y={my + 3.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={stroke}
                >
                  {edge.relation}
                </text>
              </g>
            );
          })}

          {question.statements.map((st) => {
            const pos = positions.get(st.code);
            if (!pos) return null;
            return (
              <g key={st.code}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={18}
                  fill="#EEF2FF"
                  stroke="#4338CA"
                  strokeWidth={2}
                />
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#1E1B4B"
                >
                  {st.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function LinkageView({
  question,
  answer,
  showFeedback,
  disabled,
  onChange,
}: {
  question: LinkageQuestion;
  answer?: QuestionAnswer;
  showFeedback?: boolean;
  disabled?: boolean;
  onChange: (answer: QuestionAnswer) => void;
}): React.ReactElement {
  const linksMap = answer?.kind === 'linkage' ? answer.links : {};
  const [activeCode, setActiveCode] = React.useState<string>(question.statements[0]?.code ?? '01');
  const [targetCode, setTargetCode] = React.useState<string>(question.statements[1]?.code ?? '02');
  const [relation, setRelation] = React.useState<'A' | 'D' | 'F'>('A');
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    const first = question.statements[0]?.code ?? '01';
    setActiveCode(first);
    const other = question.statements.find((s) => s.code !== first)?.code ?? first;
    setTargetCode(other);
    setErrorMsg(null);
  }, [question.id, question.statements]);

  const handleSelectActiveCode = (code: string) => {
    setActiveCode(code);
    setErrorMsg(null);
    if (targetCode === code) {
      const nextTarget = question.statements.find((s) => s.code !== code)?.code;
      if (nextTarget) setTargetCode(nextTarget);
    }
  };

  const activeLinks = linksMap[activeCode] ?? [];

  const updateLinksForActive = (nextLinks: LinkageLink[]) => {
    onChange({
      kind: 'linkage',
      links: {
        ...linksMap,
        [activeCode]: nextLinks,
      },
    });
  };

  const handleAddLink = () => {
    setErrorMsg(null);
    if (disabled) return;
    if (targetCode === activeCode) {
      setErrorMsg(STRINGS.linkage.selfLinkError);
      return;
    }
    const filtered = activeLinks.filter((l) => l.target !== '99');
    if (filtered.length >= 4) {
      setErrorMsg(STRINGS.linkage.maxCodesReached);
      return;
    }
    const candidateKey = `${targetCode}${relation}`;
    if (filtered.some((l) => formatLinkCode(l) === candidateKey)) {
      setErrorMsg(STRINGS.linkage.duplicateCodeError);
      return;
    }
    updateLinksForActive([...filtered, { target: targetCode, relation }]);
  };

  const handleSet99H = () => {
    setErrorMsg(null);
    if (disabled) return;
    updateLinksForActive([{ target: '99', relation: 'H' }]);
  };

  const handleRemoveLink = (index: number) => {
    if (disabled) return;
    updateLinksForActive(activeLinks.filter((_, i) => i !== index));
  };

  // Render passage with clickable highlighted phrases
  const renderMarkedPassage = () => {
    const nodes: React.ReactNode[] = [];
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    const regex = new RegExp(MARKER_REGEX.source, 'g');

    while ((match = regex.exec(question.passageMarked)) !== null) {
      if (match.index > lastIdx) {
        nodes.push(
          <React.Fragment key={`t-${lastIdx}`}>
            {question.passageMarked.slice(lastIdx, match.index)}
          </React.Fragment>,
        );
      }
      const code = match[1];
      const phrase = match[2];
      const isSelected = activeCode === code;
      const hasAnswer = (linksMap[code]?.length ?? 0) > 0;
      nodes.push(
        <button
          key={`m-${code}-${match.index}`}
          type="button"
          aria-pressed={isSelected}
          onClick={() => handleSelectActiveCode(code)}
          className={cn(
            'mx-0.5 inline-block min-h-[44px] max-w-full rounded-md border px-2 py-1 text-left align-middle font-medium leading-snug transition',
            isSelected
              ? 'border-brand-solid bg-brand-solid text-white shadow-sm'
              : hasAnswer
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50/70 text-rose-900 hover:border-brand dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200',
          )}
        >
          <span className="mr-1 text-xs font-bold opacity-85">{code}</span>
          <span>{phrase}</span>
        </button>,
      );
      lastIdx = regex.lastIndex;
    }

    if (lastIdx < question.passageMarked.length) {
      nodes.push(
        <React.Fragment key="t-end">{question.passageMarked.slice(lastIdx)}</React.Fragment>,
      );
    }
    return nodes;
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-brand/20 bg-brand-soft/40 p-3.5 text-xs text-ink sm:text-sm">
        <p className="font-semibold text-brand">{STRINGS.linkage.title}</p>
        <p className="mt-1 text-ink-muted">{STRINGS.linkage.instructions}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        {/* Passage Panel */}
        <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 lg:sticky lg:top-20 lg:max-h-[72vh] lg:overflow-y-auto">
          <h3 className="mb-1 text-base font-bold text-ink">{question.passageTitle}</h3>
          <p className="mb-3 text-xs text-ink-muted">{STRINGS.linkage.passageHighlightHint}</p>
          <div className="reading-prose whitespace-pre-line text-ink">{renderMarkedPassage()}</div>
        </div>

        {/* Interactive Code Grid & Statement Picker */}
        <div className="min-w-0 space-y-4">
          {/* Statement chips selector */}
          <div className="min-w-0 rounded-2xl border border-border bg-surface p-4">
            <p className="mb-2.5 text-xs font-semibold text-ink-muted">
              {STRINGS.linkage.selectStatement}
            </p>
            <div className="grid max-h-56 grid-cols-1 gap-1.5 overflow-x-hidden overflow-y-auto pr-1">
              {question.statements.map((st) => {
                const given = linksMap[st.code] ?? [];
                const expected = question.answerKey[st.code] ?? [];
                const isActive = st.code === activeCode;
                return (
                  <button
                    key={st.code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectActiveCode(st.code)}
                    className={cn(
                      'flex min-h-[44px] w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition',
                      isActive
                        ? 'border-brand bg-brand-soft/60 ring-1 ring-brand'
                        : 'border-border bg-surface hover:bg-surface-muted/60',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-xs font-bold text-brand">
                        {st.code}
                      </span>
                      <span className="truncate font-medium text-ink">{st.text}</span>
                    </span>
                    <span className="flex shrink-0 flex-wrap justify-end gap-1">
                      {given.length > 0 ? (
                        given.map((l) => (
                          <Badge key={formatLinkCode(l)} variant="brand">
                            {formatLinkCode(l)}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-ink-muted">—</span>
                      )}
                      {showFeedback ? (
                        <Badge variant="success">{expected.map(formatLinkCode).join(', ')}</Badge>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code editor for active statement */}
          {!disabled ? (
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-sm font-semibold text-ink">
                {STRINGS.linkage.addCodeTitle} <span className="text-brand">{activeCode}</span>
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeLinks.length > 0 ? (
                  activeLinks.map((link, i) => (
                    <span
                      key={`${formatLinkCode(link)}-${i}`}
                      className="inline-flex min-h-[44px] items-center gap-0.5 rounded-full border border-brand/30 bg-brand-soft pl-3.5 pr-0.5 text-xs font-bold text-brand"
                    >
                      {formatLinkCode(link)}
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(i)}
                        aria-label={`${STRINGS.a11y.removeCode} ${formatLinkCode(link)}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full hover:bg-brand/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-ink-muted">{STRINGS.linkage.noCodesYet}</span>
                )}
              </div>

              <div className="mt-4 grid min-w-0 grid-cols-1 gap-3">
                <label className="block min-w-0 text-xs font-medium text-ink-muted">
                  {STRINGS.linkage.targetLabel}
                  <select
                    value={targetCode}
                    onChange={(e) => setTargetCode(e.target.value)}
                    className="mt-1 min-h-[44px] w-full max-w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                  >
                    {question.statements.map((st) => (
                      <option key={st.code} value={st.code} disabled={st.code === activeCode}>
                        {st.code} — {st.text}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block min-w-0 text-xs font-medium text-ink-muted">
                  {STRINGS.linkage.relationLabel}
                  <select
                    value={relation}
                    onChange={(e) => setRelation(e.target.value as 'A' | 'D' | 'F')}
                    className="mt-1 min-h-[44px] w-full max-w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                  >
                    <option value="A">{STRINGS.linkage.codeA}</option>
                    <option value="D">{STRINGS.linkage.codeD}</option>
                    <option value="F">{STRINGS.linkage.codeF}</option>
                  </select>
                </label>
              </div>

              {errorMsg ? (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {errorMsg}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" size="sm" onClick={handleAddLink}>
                  <Plus className="h-4 w-4" />
                  {STRINGS.linkage.addLinkBtn}
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={handleSet99H}>
                  <Ban className="h-4 w-4" />
                  {STRINGS.linkage.setNoLinkBtn}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {showFeedback ? <LinkageDiagram question={question} userLinks={linksMap} /> : null}
    </div>
  );
}
