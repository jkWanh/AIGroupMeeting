import React from 'react';

export type QuoteProps = {
  children: React.ReactNode;
  /** Attribution / source */
  cite?: React.ReactNode;
  className?: string;
};

/**
 * A styled block-quote for slides.
 */
const Quote = ({ children, cite, className = '' }: QuoteProps) => (
  <blockquote
    className={`rounded-2xl border-l-4 border-teal-600 bg-slate-50 px-6 py-4 text-slate-700 ${className}`}
  >
    <div className="text-base leading-relaxed italic">{children}</div>
    {cite && (
      <footer className="mt-3 text-sm text-slate-500 not-italic">— {cite}</footer>
    )}
  </blockquote>
);

export default Quote;
