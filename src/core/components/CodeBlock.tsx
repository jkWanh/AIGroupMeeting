import React from 'react';

export type CodeBlockProps = {
  code: string;
  language?: string;
  caption?: string;
  className?: string;
};

/**
 * A styled code block for slides (no syntax highlighting by default;
 * extend with Prism / Shiki if needed).
 */
const CodeBlock = ({ code, language, caption, className = '' }: CodeBlockProps) => (
  <div className={className}>
    <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-5 text-sm leading-relaxed text-slate-100">
      <code data-language={language}>{code}</code>
    </pre>
    {caption && (
      <div className="mt-2 text-center text-sm text-slate-500">{caption}</div>
    )}
  </div>
);

export default CodeBlock;
