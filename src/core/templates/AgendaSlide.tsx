import React from 'react';
import SlideLayout from '../components/SlideLayout';
import Card from '../components/Card';

export type AgendaItem = {
  title: string;
  description: string;
};

export type AgendaSlideProps = {
  title?: string;
  subtitle?: string;
  items: AgendaItem[];
  /** Grid columns: 2 (default) or 3 */
  columns?: 2 | 3;
  date?: string;
};

/**
 * Template: Table-of-contents / agenda page.
 *
 * ```md
 * ## 第 2 页：目录页
 * - type: agenda
 * - items:
 *   - title: "1. ZKML 的演进与时代局限"
 *     description: 从 CNN 到 Transformer 的范式转移
 * ```
 */
const AgendaSlide = ({
  title = '目录',
  subtitle = 'Agenda',
  items,
  columns = 2,
  date,
}: AgendaSlideProps) => {
  const colsClass = columns === 3 ? 'grid-cols-3' : 'grid-cols-2';

  return (
    <SlideLayout title={title} subtitle={subtitle} footerDate={date}>
      <div className={`grid ${colsClass} gap-6`}>
        {items.map((item) => (
          <Card key={item.title} title={item.title}>
            <p className="text-slate-600">{item.description}</p>
          </Card>
        ))}
      </div>
    </SlideLayout>
  );
};

export default AgendaSlide;
