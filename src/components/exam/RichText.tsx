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

  if (!hasMath || !katexMod) {
    return <span className={cn('whitespace-pre-line', className)}>{text}</span>;
  }

  const parts = text.split(MATH_REGEX);
  return (
    <span className={cn('whitespace-pre-line', className)}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const expr = part.slice(2, -2).trim();
          const html = katexMod.default.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
          });
          return (
            <span
              key={idx}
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
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
