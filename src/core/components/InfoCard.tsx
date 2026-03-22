import React, { useState } from 'react';
import Card from './Card';
import { cls } from '../theme';

export type InfoCardItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

export type InfoCardGridProps = {
  items: InfoCardItem[];
  columns?: 2 | 3 | 4;
  className?: string;
};

/**
 * A grid of compact info cards with icon + title + summary.
 * Hovering any card shows its full detail in a centered overlay.
 */
const InfoCardGrid = ({ items, columns = 2, className = '' }: InfoCardGridProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const colsClass =
    columns === 4
      ? 'grid-cols-4'
      : columns === 3
        ? 'grid-cols-3'
        : 'grid-cols-2';

  return (
    <div className={`relative ${className}`}>
      <div className={`grid ${colsClass} gap-4`}>
        {items.map((card, idx) => (
          <div
            key={card.title}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <div className={`${cls.iconBox} h-10 w-10 text-2xl`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {card.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {card.summary}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {activeIndex !== null && (
        <div className={cls.overlay}>
          <div className={`w-full max-w-2xl ${cls.overlayCard} p-6`}>
            <div className="flex items-center gap-4">
              <div className={`${cls.iconBox} h-12 w-12 text-3xl`}>
                {items[activeIndex].icon}
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-900">
                  {items[activeIndex].title}
                </div>
                <div className="mt-1 text-sm text-slate-500">
                  {items[activeIndex].summary}
                </div>
              </div>
            </div>
            <div className="mt-4 text-sm text-slate-700">
              {items[activeIndex].detail}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoCardGrid;
