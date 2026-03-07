import React from 'react';

export type BulletListProps = {
  items: React.ReactNode[];
  /** "disc" (default) | "decimal" | "none" */
  variant?: 'disc' | 'decimal' | 'none';
  className?: string;
};

/**
 * A consistent bullet / numbered list for slide content.
 */
const BulletList = ({ items, variant = 'disc', className = '' }: BulletListProps) => {
  const Tag = variant === 'decimal' ? 'ol' : 'ul';
  const listStyle =
    variant === 'disc'
      ? 'list-disc'
      : variant === 'decimal'
        ? 'list-decimal'
        : 'list-none';

  return (
    <Tag className={`space-y-2 pl-5 text-slate-700 ${listStyle} ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="text-base leading-relaxed">
          {item}
        </li>
      ))}
    </Tag>
  );
};

export default BulletList;
