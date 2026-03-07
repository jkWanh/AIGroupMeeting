import React from 'react';
import SlideLayout from '../components/SlideLayout';

export type TitleSlideProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Presenter name shown below the subtitle */
  presenter?: string;
  date?: string;
  references?: React.ReactNode;
};

/**
 * Template: Full-screen centered title page.
 *
 * ```md
 * ## 第 1 页：标题页
 * - type: title
 * - title: 面向 Transformer 时代的高性能零知识证明架构
 * - subtitle: High-Performance ZK-Proof Architecture …
 * - presenter: 王景宽
 * ```
 */
const TitleSlide = ({
  title,
  subtitle,
  presenter,
  date,
  references,
}: TitleSlideProps) => (
  <SlideLayout
    title={title}
    subtitle={
      subtitle || presenter ? (
        <span className="block text-base sm:text-lg leading-relaxed">
          {subtitle}
          {presenter && (
            <span className="mt-4 block text-base text-slate-600">
              汇报人：{presenter}
            </span>
          )}
        </span>
      ) : undefined
    }
    headerAlign="center"
    centerHeader
    footerDate={date}
    references={references}
  >
    <></>
  </SlideLayout>
);

export default TitleSlide;
