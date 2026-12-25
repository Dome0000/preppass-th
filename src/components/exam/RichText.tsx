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

const MATH_REGEX = /(\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\s)[^$\n]+?(?<!\s|\\)\$(?!\d))/g;
const HAS_MATH_REGEX = /\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\s)[^$\n]+?(?<!\s|\\)\$(?!\d)/;
const BOLD_REGEX = /(\*\*(?:(?!\*\*).)+\*\*)/g;
const ITALIC_REGEX = /(\*(?![\s*])[^*\n]+?(?<![\s*])\*)/g;
const CODE_REGEX = /(`[^`\n]+`)/g;

function renderMathPart(part: string, katexMod: KatexModule, key: string): React.ReactNode {
  if (part.startsWith('$$') && part.endsWith('$$')) {
    const expr = part.slice(2, -2).trim();
    const html = katexMod.default.renderToString(expr, {
      displayMode: true,
      throwOnError: false,
      trust: false,
    });
    return (
      <span
        key={key}
        className="my-2 block max-w-full overflow-x-auto overflow-y-hidden"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
    const expr = part.slice(1, -1).trim();
    const html = katexMod.default.renderToString(expr, {
      displayMode: false,
      throwOnError: false,
      trust: false,
    });
    return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <React.Fragment key={key}>{part}</React.Fragment>;
}

function renderTextWithMath(
  text: string,
  katexMod: KatexModule | null,
  keyPrefix: string,
): React.ReactNode[] {
  if (!katexMod) {
    return [<React.Fragment key={keyPrefix}>{text}</React.Fragment>];
  }
  const mathParts = text.split(MATH_REGEX);
  return mathParts.map((mathPart, mi) => renderMathPart(mathPart, katexMod, `${keyPrefix}-m${mi}`));
}

function renderInlineFormatting(
  text: string,
  katexMod: KatexModule | null,
  keyPrefix: string,
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Split math FIRST (even before KaTeX loads) so asterisks inside LaTeX (e.g. $x^*$)
  // are never treated as italic markers
  const mathParts = text.split(MATH_REGEX);
  mathParts.forEach((segment, si) => {
    const segKey = `${keyPrefix}-s${si}`;
    const isMathSegment =
      (segment.startsWith('$$') && segment.endsWith('$$')) ||
      (segment.startsWith('$') && segment.endsWith('$') && segment.length > 2);
    if (isMathSegment) {
      if (katexMod) {
        nodes.push(renderMathPart(segment, katexMod, segKey));
      } else {
        nodes.push(<React.Fragment key={segKey}>{segment}</React.Fragment>);
      }
      return;
    }
    const italicParts = segment.split(ITALIC_REGEX);
    italicParts.forEach((iPart, ii) => {
      const iKey = `${segKey}-i${ii}`;
      if (iPart.startsWith('*') && iPart.endsWith('*') && iPart.length > 2) {
        nodes.push(
          <em key={iKey} className="italic">
            {renderTextWithMath(iPart.slice(1, -1), katexMod, iKey)}
          </em>,
        );
      } else if (iPart) {
        nodes.push(<React.Fragment key={iKey}>{iPart}</React.Fragment>);
      }
    });
  });
  return nodes;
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
    nodes.push(...renderInlineFormatting(part, katexMod, key));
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
  const hasMath = React.useMemo(() => HAS_MATH_REGEX.test(text), [text]);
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
