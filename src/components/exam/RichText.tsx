import * as React from 'react';
import { cn } from '@/lib/utils';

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

const MATH_REGEX = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
const BOLD_REGEX = /(\*\*[^*]+\*\*)/g;
const CODE_REGEX = /(`[^`\n]+`)/g;

function renderMathPart(part: string, katexMod: KatexModule, key: string): React.ReactNode {
  if (part.startsWith('$$') && part.endsWith('$$')) {
    const expr = part.slice(2, -2).trim();
    const html = katexMod.default.renderToString(expr, {
      displayMode: true,
      throwOnError: false,
    });
    return (
      <span
        key={key}
        className="my-2 block overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
    const expr = part.slice(1, -1).trim();
    const html = katexMod.default.renderToString(expr, {
      displayMode: false,
      throwOnError: false,
    });
    return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <React.Fragment key={key}>{part}</React.Fragment>;
}

function renderPlainText(
  text: string,
  katexMod: KatexModule | null,
  keyPrefix: string,
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const codeParts = text.split(CODE_REGEX);
  codeParts.forEach((part, ci) => {
    const key = `${keyPrefix}-c${ci}`;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[0.9em] text-ink"
        >
          {part.slice(1, -1)}
        </code>,
      );
      return;
    }
    if (!katexMod) {
      nodes.push(<React.Fragment key={key}>{part}</React.Fragment>);
      return;
    }
    const mathParts = part.split(MATH_REGEX);
    mathParts.forEach((mathPart, mi) => {
      nodes.push(renderMathPart(mathPart, katexMod, `${key}-m${mi}`));
    });
  });
  return nodes;
}

function renderRichText(
  text: string,
  katexMod: KatexModule | null,
  keyPrefix = 'r',
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const boldParts = text.split(BOLD_REGEX);
  boldParts.forEach((part, bi) => {
    const key = `${keyPrefix}-b${bi}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      nodes.push(
        <strong key={key} className="font-bold text-ink">
          {renderPlainText(part.slice(2, -2), katexMod, key)}
        </strong>,
      );
      return;
    }
    nodes.push(...renderPlainText(part, katexMod, key));
  });
  return nodes;
}

export function RichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}): React.ReactElement {
  const hasMath = text.includes('$');
  const [katexMod, setKatexMod] = React.useState<KatexModule | null>(null);

  React.useEffect(() => {
    if (!hasMath) return;
    let active = true;
    void loadKatex().then((mod) => {
      if (active) setKatexMod(mod);
    });
    return () => {
      active = false;
    };
  }, [hasMath]);

  return (
    <span className={cn('whitespace-pre-line', className)}>
      {renderRichText(text, hasMath ? katexMod : null)}
    </span>
  );
}
