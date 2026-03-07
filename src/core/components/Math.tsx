import { useEffect, useRef } from 'react';
import 'katex/dist/katex.min.css';

export type MathProps = {
  /** LaTeX formula string */
  formula: string;
  /** true = block-level (displayMode), false = inline */
  display?: boolean;
  className?: string;
};

/**
 * Renders a LaTeX formula via KaTeX.
 *
 * Usage:
 *   <Math formula="E = mc^2" />
 *   <Math formula="\sum_{i=1}^n x_i" display />
 */
const Math = ({ formula, display = false, className }: MathProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      import('katex').then((katex) => {
        katex.default.render(formula, ref.current!, {
          throwOnError: false,
          displayMode: display,
        });
      });
    }
  }, [formula, display]);

  return <span ref={ref} className={className} />;
};

export default Math;
