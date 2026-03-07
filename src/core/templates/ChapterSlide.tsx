import React from 'react';
import SlideLayout from '../components/SlideLayout';

export type ChapterSlideProps = {
  /** e.g. "CHAPTER 01" or "第一章" */
  number: string;
  title: string;
  subtitle?: string;
  date?: string;
};

/**
 * Template: Chapter divider — centered number + title.
 *
 * ```md
 * ## 章节页
 * - type: chapter
 * - number: CHAPTER 01
 * - title: ZKML 的演进与时代局限
 * - subtitle: 从 CNN 到 Transformer 的范式转移
 * ```
 */
const ChapterSlide = ({
  number,
  title,
  subtitle,
  date,
}: ChapterSlideProps) => (
  <SlideLayout
    title={
      <>
        <span className="block text-base font-semibold tracking-[0.3em] text-slate-500">
          {number}
        </span>
        <span className="mt-3 block">{title}</span>
      </>
    }
    subtitle={subtitle}
    headerAlign="center"
    centerHeader
    footerDate={date}
  >
    <></>
  </SlideLayout>
);

export default ChapterSlide;
