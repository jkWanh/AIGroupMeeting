import React from 'react';
import SlideLayout from '../components/SlideLayout';

export type SectionBullet = {
  text: React.ReactNode;
  /** Optional accent color name for the bullet label */
  color?: string;
};

export type SectionSlideProps = {
  /** Section number, e.g. "1.1" */
  number: string;
  title: string;
  subtitle?: string;
  /** Optional description paragraphs or bullet points */
  bullets?: SectionBullet[] | React.ReactNode[];
  date?: string;
};

/**
 * Template: Section / interlude page between content slides.
 *
 * Shows a centered section number, large title, optional subtitle,
 * and a list of description bullets in styled cards.
 *
 * ```md
 * ## 穿插页
 * - type: section
 * - number: "1.1"
 * - title: zk4DT
 * - subtitle: From Path Validation to Matrix Lookups
 * - bullets:
 *   - ZKML 的起点 …
 *   - 提出了利用查找协议 …
 * ```
 */
const SectionSlide = ({
  number,
  title,
  subtitle,
  bullets,
  date,
}: SectionSlideProps) => (
  <SlideLayout title="" footerDate={date}>
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">
            {number}
          </div>
          <div className="mt-2 text-4xl font-bold text-slate-900">{title}</div>
          {subtitle && (
            <div className="mt-3 text-xl font-semibold text-slate-700">
              {subtitle}
            </div>
          )}
        </div>

        {bullets && bullets.length > 0 && (
          <div className="flex items-center justify-center">
            <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
              {bullets.map((bullet, i) => {
                const content =
                  typeof bullet === 'object' && bullet !== null && 'text' in bullet
                    ? (bullet as SectionBullet).text
                    : bullet;
                return (
                  <div
                    key={i}
                    className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  </SlideLayout>
);

export default SectionSlide;
