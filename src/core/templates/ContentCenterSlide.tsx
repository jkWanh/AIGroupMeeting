import React, { useState } from 'react';
import SlideLayout from '../components/SlideLayout';
import { cls } from '../theme';

export type ContentCenterSlideProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  summary?: React.ReactNode;
  children: React.ReactNode;
  date?: string;
  references?: React.ReactNode;
};

/**
 * Template: Centered single-column content page.
 *
 * Good for a single image, workflow diagram, or focused narrative.
 *
 * ```md
 * ## 内容页
 * - type: content-center
 * - title: ZK Core Primitives
 * - children: <SlideImage …>
 * ```
 */
const ContentCenterSlide = ({
  title,
  subtitle,
  summary,
  children,
  date,
  references,
}: ContentCenterSlideProps) => {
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
        <div className="flex items-center justify-center">{children}</div>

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

export default ContentCenterSlide;
