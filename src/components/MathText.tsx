import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

function replaceSymbols(raw: string): string {
  return raw
    .replace(/\\iff/g, '⇔')
    .replace(/\\implies/g, '⇒')
    .replace(/\\approx/g, '≈')
    .replace(/\\left/g, '')
    .replace(/\\right/g, '')
    .replace(/\\mid/g, '|')
    .replace(/\\sum/g, 'Σ')
    .replace(/\\%/g, '%')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\ne/g, '≠')
    .replace(/\\equiv/g, '≡')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\subset/g, '⊂')
    .replace(/\\in/g, '∈')
    .replace(/\\notin/g, '∉')
    .replace(/\\to/g, '→')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\circ/g, '∘')
    .replace(/\\degree/g, '°')
    .replace(/\\theta/g, 'θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\phi/g, 'φ')
    .replace(/\\pi/g, 'π')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\triangle/g, '△')
    .replace(/\\angle/g, '∠')
    .replace(/\\perp/g, '⊥')
    .replace(/\\parallel/g, '∥')
    .replace(/\\sim/g, '∼')
    .replace(/\\infty/g, '∞')
    .replace(/\\dots/g, '…')
    .replace(/\\ldots/g, '…')
    .replace(/\\cdots/g, '⋯')
    .replace(/\\emptyset/g, '∅')
    .replace(/\\mathbb\{N\}/g, 'ℕ')
    .replace(/\\mathbb\{R\}/g, 'ℝ')
    .replace(/\\mathbb\{Z\}/g, 'ℤ')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\\tan/g, 'tan')
    .replace(/\\cot/g, 'cot')
    .replace(/\\sec/g, 'sec')
    .replace(/\\csc/g, 'cosec')
    .replace(/\\cosec/g, 'cosec')
    .replace(/\\gcd/g, 'HCF')
    .replace(/\\quad/g, '  ')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}');
}

function findMatchingBrace(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '{' && str[i - 1] !== '\\') depth++;
    else if (str[i] === '}' && str[i - 1] !== '\\') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function renderMathNodes(expr: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < expr.length) {
    // Handle \frac{a}{b}
    if (expr.startsWith('\\frac{', i)) {
      const open1 = i + 5;
      const close1 = findMatchingBrace(expr, open1);
      if (close1 !== -1 && expr[close1 + 1] === '{') {
        const open2 = close1 + 1;
        const close2 = findMatchingBrace(expr, open2);
        if (close2 !== -1) {
          const num = expr.slice(open1 + 1, close1);
          const den = expr.slice(open2 + 1, close2);
          nodes.push(
            <span
              key={`${keyPrefix}-f-${k++}`}
              className="inline-flex flex-col items-center align-middle mx-1 leading-none text-[0.88em]"
            >
              <span className="px-1 pb-0.5">{renderMathNodes(num, `${keyPrefix}n${k}`)}</span>
              <span className="w-full border-t border-current px-1 pt-0.5 text-center">
                {renderMathNodes(den, `${keyPrefix}d${k}`)}
              </span>
            </span>
          );
          i = close2 + 1;
          continue;
        }
      }
    }

    // Handle \sqrt{a}
    if (expr.startsWith('\\sqrt{', i)) {
      const open = i + 5;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <span
            key={`${keyPrefix}-sq-${k++}`}
            className="inline-flex items-center align-baseline mx-0.5"
          >
            <span className="font-sans not-italic mr-[1px] select-none">√</span>
            <span className="border-t border-current px-0.5 pt-[1px] leading-tight">
              {renderMathNodes(inner, `${keyPrefix}s${k}`)}
            </span>
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle \pmatrix{a & b \\ c & d}
    if (expr.startsWith('\\pmatrix{', i)) {
      const open = i + 8;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        const rows = inner.split('\\\\').map((r) => r.split('&').map((c) => c.trim()));
        const cols = Math.max(...rows.map((r) => r.length), 1);
        nodes.push(
          <span
            key={`${keyPrefix}-mat-${k++}`}
            className="inline-flex items-center align-middle mx-1.5 my-0.5 px-1.5 py-0.5 border-l-2 border-r-2 border-slate-700 rounded-md bg-white/60"
          >
            <span
              className="grid gap-x-2.5 gap-y-0.5 text-center text-[0.9em]"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, auto))` }}
            >
              {rows.flatMap((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <span key={`${rIdx}-${cIdx}`} className="tabular-nums">
                    {renderMathNodes(cell, `${keyPrefix}m${k}-${rIdx}-${cIdx}`)}
                  </span>
                ))
              )}
            </span>
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle \text{...}
    if (expr.startsWith('\\text{', i)) {
      const open = i + 5;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <span key={`${keyPrefix}-tx-${k++}`} className="font-sans not-italic">
            {inner}
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle \operatorname{...}
    if (expr.startsWith('\\operatorname{', i)) {
      const open = i + 13;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <span key={`${keyPrefix}-op-${k++}`} className="not-italic">
            {inner}
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle \pmod{...}
    if (expr.startsWith('\\pmod{', i)) {
      const open = i + 5;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <span key={`${keyPrefix}-pm-${k++}`} className="font-sans not-italic ml-1">
            (mod {renderMathNodes(inner, `${keyPrefix}p${k}`)})
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle \bar{A}
    if (expr.startsWith('\\bar{', i)) {
      const open = i + 4;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <span key={`${keyPrefix}-br-${k++}`} className="border-t border-current px-[1px]">
            {renderMathNodes(inner, `${keyPrefix}b${k}`)}
          </span>
        );
        i = close + 1;
        continue;
      }
    }

    // Handle ^{...} or ^c
    if (expr[i] === '^') {
      if (expr[i + 1] === '{') {
        const close = findMatchingBrace(expr, i + 1);
        if (close !== -1) {
          const inner = expr.slice(i + 2, close);
          if (inner === '\\circ') {
            nodes.push(<span key={`${keyPrefix}-deg-${k++}`}>°</span>);
          } else {
            nodes.push(
              <sup key={`${keyPrefix}-sup-${k++}`} className="text-[0.72em] leading-none">
                {renderMathNodes(inner, `${keyPrefix}u${k}`)}
              </sup>
            );
          }
          i = close + 1;
          continue;
        }
      } else if (i + 1 < expr.length) {
        const ch = expr[i + 1];
        nodes.push(
          <sup key={`${keyPrefix}-sup-${k++}`} className="text-[0.72em] leading-none">
            {ch}
          </sup>
        );
        i += 2;
        continue;
      }
    }

    // Handle _{...} or _c
    if (expr[i] === '_') {
      if (expr[i + 1] === '{') {
        const close = findMatchingBrace(expr, i + 1);
        if (close !== -1) {
          const inner = expr.slice(i + 2, close);
          nodes.push(
            <sub key={`${keyPrefix}-sub-${k++}`} className="text-[0.72em] leading-none">
              {renderMathNodes(inner, `${keyPrefix}l${k}`)}
            </sub>
          );
          i = close + 1;
          continue;
        }
      } else if (i + 1 < expr.length) {
        const ch = expr[i + 1];
        nodes.push(
          <sub key={`${keyPrefix}-sub-${k++}`} className="text-[0.72em] leading-none">
            {ch}
          </sub>
        );
        i += 2;
        continue;
      }
    }

    // Collect plain math text up to next special token
    let next = i + 1;
    while (
      next < expr.length &&
      expr[next] !== '^' &&
      expr[next] !== '_' &&
      !expr.startsWith('\\frac{', next) &&
      !expr.startsWith('\\sqrt{', next) &&
      !expr.startsWith('\\pmatrix{', next) &&
      !expr.startsWith('\\text{', next) &&
      !expr.startsWith('\\operatorname{', next) &&
      !expr.startsWith('\\pmod{', next) &&
      !expr.startsWith('\\bar{', next)
    ) {
      next++;
    }

    const chunk = replaceSymbols(expr.slice(i, next));
    nodes.push(<React.Fragment key={`${keyPrefix}-t-${k++}`}>{chunk}</React.Fragment>);
    i = next;
  }

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(\$[^$]+\$)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          const inner = part.slice(1, -1);
          return (
            <span
              key={idx}
              className="font-[family-name:var(--font-math)] italic tracking-[0.01em] inline-block align-baseline"
            >
              {renderMathNodes(inner, `m${idx}`)}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
