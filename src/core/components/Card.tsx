import React from 'react';

export type CardProps = {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Dot color before the title (Tailwind bg-* class) */
  dotColor?: string;
};

/**
 * A minimal bordered card with optional title dot.
 */
const Card = ({
  title,
  children,
  className = '',
  dotColor = 'bg-blue-700',
}: CardProps) => (
  <div className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
    {title && (
      <h3 className="text-slate-900 font-semibold mb-4 flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${dotColor}`} /> {title}
      </h3>
    )}
    {children}
  </div>
);

export default Card;
