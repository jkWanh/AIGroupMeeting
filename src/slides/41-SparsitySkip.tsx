import { useState, type ReactNode } from 'react';
import { Card, Math, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import sparsityImg from '../assets/slides/sparsity.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: ReactNode;
};

const SparsitySkipSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🧱',
      title: 'Sumcheck 的 2 幂次要求',
      summary: '填充冗余的物理来源。',
      detail: (
        <>
          为了适配和检验协议，原始维度（如 4096）之外的区域必须填充到最近的 <Math formula="2^k" />
          ，这在矩阵 A 的右侧与下方形成巨大“零元素区”。
        </>
      ),
    },
    {
      icon: '⚡',
      title: '“按需计算”的点积逻辑',
      summary: '精细化点积跳过。',
      detail: (
        <>
          在执行式 (4) 的内层点积时，矩阵 A 的元素作为系数参与运算。由于 0 × any = 0，
          证明者通过索引直接跳过填充区域，仅对有效数据块执行有限域乘法。
        </>
      ),
    },
    {
      icon: '📈',
      title: '回归原始模型规模',
      summary: '计算复杂度的实质降级。',
      detail: (
        <>
          该策略使 Bookkeeping 实际开销不再受限于填充后的 <Math formula="2^{\lceil \log n \rceil}" />，
          而是与原始 <Math formula="n \times m" /> 成比例，显著减少无效的加法与乘法负担。
        </>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="基于稀疏性的计算跳过策略" footerDate="2026年1月">
      <div className="flex h-full flex-col gap-6 text-slate-700">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={sparsityImg} alt="Sparsity skip workflow" />
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{card.title}</div>
                    <div className="mt-1 text-xs text-slate-500">{card.summary}</div>
                  </div>
                </div>
              </Card>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                    {cards[activeIndex].icon}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                    <div className="mt-1 text-sm text-slate-500">{cards[activeIndex].summary}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideLayout>
  );
};

export default SparsitySkipSlide;
