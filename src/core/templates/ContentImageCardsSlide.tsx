import React, { useState } from 'react';
import SlideLayout from '../components/SlideLayout';
import SlideImage from '../components/SlideImage';
import Card from '../components/Card';
import { cls } from '../theme';

export type ContentCard = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

export type ContentImageCardsSlideProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Hover the title to show this summary text */
  summary?: React.ReactNode;
  image: {
    src: string;
    alt: string;
    caption?: string;
    subcaption?: string;
    heightClass?: string;
  };
  /** Optional note below the image */
  imageNote?: React.ReactNode;
  cards: ContentCard[];
  /** Left / right width ratio (default "1fr_1.15fr") */
  ratio?: string;
  date?: string;
  references?: React.ReactNode;
};

/**
 * Template: Left image + right 2×2 bento cards (the most common content layout).
 *
 * ```md
 * ## 内容页
 * - type: content-image-cards
 * - title: 查找协议的技术跃迁
 * - image: src/assets/slides/lookup.png
 * - cards:
 *   - icon: 🧩
 *     title: 高维数据统一表达
 *     summary: 将决策树编码为矩阵 …
 *     detail: 把树结构映射为 N_tot × (2d+1) 的矩阵 …
 * ```
 */
const ContentImageCardsSlide = ({
  title,
  subtitle,
  summary,
  image,
  imageNote,
  cards,
  ratio = '1fr_1.15fr',
  date,
  references,
}: ContentImageCardsSlideProps) => {
  const [showSummary, setShowSummary] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
        <div className={`grid gap-6`} style={{ gridTemplateColumns: ratio.replace('_', ' ') }}>
          <div className="space-y-4">
            <div className={cls.surfaceCompact}>
              <SlideImage
                src={image.src}
                alt={image.alt}
                caption={image.caption}
                subcaption={image.subcaption}
                heightClass={image.heightClass}
              />
            </div>
            {imageNote && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                {imageNote}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {cards.map((item, idx) => (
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
                      {cards[activeIndex].icon}
                    </div>
                    <div className="text-base font-semibold text-slate-900">
                      {cards[activeIndex].title}
                    </div>
                  </div>
                  <div className="mt-3 text-sm text-slate-700">
                    {cards[activeIndex].detail}
                  </div>
                </div>
              </div>
            )}
          </div>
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

export default ContentImageCardsSlide;
