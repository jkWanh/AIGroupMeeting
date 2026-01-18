import React, { useState } from 'react';
import { SlideLayout } from '../components/Theme';

type SlideWithSummaryProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  summary?: React.ReactNode;
  footerDate?: string;
  references?: React.ReactNode;
  children: React.ReactNode;
};

const SlideWithSummary = ({
  title,
  subtitle,
  summary,
  footerDate,
  references,
  children,
}: SlideWithSummaryProps) => {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <SlideLayout
      title={
        <span
          onMouseEnter={() => setShowSummary(true)}
          onMouseLeave={() => setShowSummary(false)}
          className="inline-block"
        >
          {title}
        </span>
      }
      subtitle={subtitle}
      footerDate={footerDate}
      references={references}
    >
      <>
        {children}
        {summary && showSummary && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center text-lg text-slate-700 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              {summary}
            </div>
          </div>
        )}
      </>
    </SlideLayout>
  );
};

export default SlideWithSummary;
