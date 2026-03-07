import React, { useState } from 'react';
import Card from './Card';
import { cls } from '../theme';

export type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

export type BentoGridProps = {
  items: BentoItem[];
  /** Grid columns (default 2) */
  columns?: 2 | 3;
  className?: string;
};

/**
 * A 2×2 (or 2×3) "bento" card grid with hover-to-reveal detail overlay.
 *
 * Each card shows an icon, title, and short summary. When hovered, a
 * centered overlay displays the full detail text.
 */
const BentoGrid = ({ items, columns = 2, className = '' }: BentoGridProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const colsClass = columns === 3 ? 'grid-cols-3' : 'grid-cols-2';

  return (
    <div className={`relative ${className}`}>
      <div className={`grid ${colsClass} gap-4`}>
        {items.map((item, idx) => (
          <Card key={item.title} title={undefined}>
            <div
              className="relative h-full min-h-[170px]"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-center gap-3 text-slate-900">
                <div className={`${cls.iconBox} h-11 w-11 text-2xl`}>
                  {item.icon}
                </div>
                <div className="text-base font-semibold">{item.title}</div>
              </div>
              <div className="mt-3 text-sm text-slate-600 space-y-2">
                {item.summary}
              </div>
              <div className="mt-3 text-xs text-slate-400">悬停查看更多</div>
            </div>
          </Card>
        ))}
      </div>

      {activeIndex !== null && (
        <div className={cls.overlay}>
          <div className={`w-full max-w-[520px] ${cls.overlayCard}`}>
            <div className="flex items-center gap-3">
              <div className={`${cls.iconBox} h-11 w-11 text-2xl`}>
                {items[activeIndex].icon}
              </div>
              <div className="text-base font-semibold text-slate-900">
                {items[activeIndex].title}
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-700">
              {items[activeIndex].detail}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BentoGrid;
