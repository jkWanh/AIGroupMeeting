import React, { useState } from 'react';
import SlideLayout from '../components/SlideLayout';
import { cls } from '../theme';

export type ContentSplitSlideProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  summary?: React.ReactNode;
  left: React.ReactNode;
  right: React.ReactNode;
  /** CSS grid column ratio (default "1fr_1fr") */
  ratio?: string;
  date?: string;
  references?: React.ReactNode;
};

/**
 * Template: Two-column split layout.
 *
 * Accepts arbitrary left / right content. Use with `SlideImage`,
 * `Card`, `Math`, etc.
 *
 * ```md
 * ## 内容页
 * - type: content-split
 * - title: 局限性 1
 * - ratio: "0.8fr_1.2fr"
 * - left: <SlideImage …>
 * - right: <Card …>
 * ```
 */
const ContentSplitSlide = ({
  title,
  subtitle,
  summary,
  left,
  right,
  ratio = '1fr_1fr',
  date,
  references,
}: ContentSplitSlideProps) => {
  const [showSummary, setShowSummary] = useState(false);

  const titleNode = summary ? (
    <span
      onMouseEnter={() => setShowSummary(true)}
      onMouseLeave={() => setShowSummary(false)}
      className="inline-block"
    >
      {title}
    </span>
  ) : (
    title
  );

  return (
    <SlideLayout
      title={titleNode}
      subtitle={subtitle}
      footerDate={date}
      references={references}
    >
      <>
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: ratio.replace('_', ' ') }}
        >
          <div className="space-y-4">{left}</div>
          <div className="space-y-4">{right}</div>
        </div>

        {summary && showSummary && (
          <div className={cls.overlay}>
            <div className={`w-full max-w-3xl ${cls.overlayCardLg} text-center text-lg text-slate-700`}>
              {summary}
            </div>
          </div>
        )}
      </>
    </SlideLayout>
  );
};

export default ContentSplitSlide;
