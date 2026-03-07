import { useState, type ReactNode } from 'react';
import { SlideLayout, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import splitBlockImg from '../assets/slides/split-block.png';

type InfoCard = {
  title: string;
  summary: ReactNode;
  detail: ReactNode;
};

const BookkeepingOptimizationSlide = () => {
  const cards: InfoCard[] = [
    {
      title: '核心数学转换',
      summary: 'MLE 定义、eq 分解性质与 zkGPT 优化公式。',
      detail: (
        <div className="text-sm text-slate-700">
          <div className="text-slate-600">多线性扩展 (MLE) 定义：</div>
          <div className="mt-2 flex justify-center">
            <Math
              display
              formula="\tilde{A}(r \| c)=\sum_{b \in\{0,1\}^{\lceil\log n\rceil}} \tilde{eq}(r, b) \cdot \tilde{A}(b \| c)"
            />
          </div>
          <div className="mt-4 text-slate-600">
            <Math formula="\tilde{eq}" /> 函数分解性质（令 <Math formula="r=x\|y" />，<Math formula="b=L\|R" />）：
          </div>
          <div className="mt-2 flex justify-center">
            <Math display formula="\tilde{eq}(r, b)=\tilde{eq}(x, L) \cdot \tilde{eq}(y, R)" />
          </div>
          <div className="mt-4 text-slate-600">zkGPT 优化公式 (Equation 4)：</div>
          <div className="mt-2 flex justify-center">
            <Math
              display
              formula="\tilde{A}(r \| c)=\sum_{L \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(x, L) \cdot\left(\sum_{R \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(y, R) \cdot \tilde{A}(L\| R\| c)\right)"
            />
          </div>
        </div>
      ),
    },
    {
      title: '分组计算逻辑流图',
      summary: (
        <div className="flex flex-wrap items-center gap-2 text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">组内点积</span>
          <span className="text-xs text-slate-400">→</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">向量整合</span>
          <span className="text-xs text-slate-400">→</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">组间点积</span>
        </div>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          <div className="space-y-3 text-slate-600">
            <div>
              Step 1：组内点积 —— 在各分组 L 内，计算 <Math formula="\tilde{eq}(y, \cdot)" /> 与数据块的点积。
            </div>
            <div>Step 2：向量整合 —— 将各组结果汇总为中间向量。</div>
            <div>
              Step 3：组间点积 —— 将中间向量与 <Math formula="\tilde{eq}(x, \cdot)" /> 执行最终点积，得到
              <Math formula="\tilde{A}(r \| c)" />。
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '算法优势 (Efficiency Gains)',
      summary: (
        <div className="text-slate-600">
          预计算复杂度降至 <Math formula="O(2^{\frac{\lceil\log n\rceil}{2}})" />。
        </div>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          <div className="text-slate-600">
            预计算优化：<Math formula="\tilde{eq}(x, \cdot)" /> 与 <Math formula="\tilde{eq}(y, \cdot)" /> 的复杂度降至
            <Math formula="O(2^{\frac{\lceil\log n\rceil}{2}})" />。
          </div>
          <div className="mt-2 text-slate-600">
            性能提升：将高阶复杂度运算转化为低阶分组并行运算，大幅削减有限域乘法与加法的总数。
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="优化一 —— 基于分组的高效 Bookkeeping 算法" footerDate="2026年1月">
      <div className="relative flex h-full flex-col gap-6 text-slate-700">
        <div
          className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-sm shadow-sm"
          onMouseEnter={() => setActiveIndex(0)}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <div className="text-sm font-semibold text-slate-900">{cards[0].title}</div>
          <div className="mt-2 text-slate-600">{cards[0].summary}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={splitBlockImg} alt="Split-block workflow" />
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-6">
          <div
            className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-sm shadow-sm"
            onMouseEnter={() => setActiveIndex(1)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="text-sm font-semibold text-slate-900">{cards[1].title}</div>
            <div className="mt-2 text-slate-600">{cards[1].summary}</div>
          </div>

          <div
            className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-sm shadow-sm"
            onMouseEnter={() => setActiveIndex(2)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="text-sm font-semibold text-slate-900">{cards[2].title}</div>
            <div className="mt-2 text-slate-600">{cards[2].summary}</div>
          </div>
        </div>

        {activeIndex !== null && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="text-base font-semibold text-slate-900">{cards[activeIndex].title}</div>
              <div className="mt-4">{cards[activeIndex].detail}</div>
            </div>
          </div>
        )}
      </div>
    </SlideLayout>
  );
};

export default BookkeepingOptimizationSlide;
