import { useState, type ReactNode } from 'react';
import { SlideLayout, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import ledderImg from '../assets/slides/ledder.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: ReactNode;
  detail: ReactNode;
};

const PrecomputeMultiplicationSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '📉',
      title: '低比特量化特性',
      summary: (
        <>
          <Math formula="2^Q \ll |\mathbb{F}|" />
        </>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          LLM 权重经过量化处理，矩阵 <Math formula="A" /> 的元素取值严格限定在
          <Math formula="[0, 2^Q]" /> 范围内（如 <Math formula="Q=8" />）。
          相对于海量有限域空间，其实际乘积结果种类极其有限。
        </div>
      ),
    },
    {
      icon: '➕',
      title: '乘积结果的线性推导',
      summary: (
        <span>
          <Math formula="A_{i,j} \cdot \tilde{eq} = k \cdot \tilde{eq}" />
        </span>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          所有可能乘积结果 <Math formula="A_{i,j} \cdot \tilde{eq}" /> 均为
          <Math formula="\tilde{eq}" /> 的 <Math formula="\{0, 1, \dots, 2^Q\}" /> 倍。
          仅需对 <Math formula="\tilde{eq}" /> 执行少量有限域加法（循环累加），即可预先推导出
          当前分组内所有可能的乘积值。
        </div>
      ),
    },
    {
      icon: '🔍',
      title: 'O(N) 乘法降级为 O(N) 查表',
      summary: (
        <>
          查找即计算
        </>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          实际计算内层点积时，不再执行真实乘法指令，而是以量化权重作为索引从预计算表中直接取值。
          计算重心从 CPU 密集型乘法转移为内存友好的查找操作。
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="基于预计算的有限域乘法优化策略" footerDate="2026年1月">
      <div className="flex h-full flex-col gap-6 text-slate-700">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={ledderImg} alt="Precompute multiplication" />
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                  {card.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{card.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{card.summary}</div>
                </div>
              </div>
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

export default PrecomputeMultiplicationSlide;
