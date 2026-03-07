import { useState } from 'react';
import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import constraintTypesImg from '../assets/slides/4-types.png';

type ConstraintCard = {
  icon: string;
  title: string;
  summary: string;
  detail: React.ReactNode;
};

const ConstraintClassificationSlide = () => {
  const cards: ConstraintCard[] = [
    {
      icon: '➕',
      title: 'Ⅰ 类：基础算术约束',
      summary: '加法与乘法构成最基本算子。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>定义：仅包含加法与乘法。</div>
          <Math display formula="q_{y}=q_{x_{1}}+q_{x_{2}}" />
          <Math display formula="q_{y}=q_{x_{1}} \cdot q_{x_{2}}" />
          <div>应用：遍布 LLM 所有网络层，是构成复杂逻辑的基础。</div>
        </div>
      ),
    },
    {
      icon: '➗',
      title: 'Ⅱ 类：混合除法约束',
      summary: '包含除法、取整与算术运算。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>定义：包含除法、取整与算术运算。</div>
          <Math
            display
            formula="q_{y}=\text{round}\left(\frac{S_{x_{1}} S_{x_{2}}}{S_{y}} q_{x_{1}} q_{x_{2}}\right)"
          />
          <div>应用：适用于所有网络层，处理量化后的尺度缩放。</div>
        </div>
      ),
    },
    {
      icon: '√',
      title: 'Ⅲ 类：根号规约约束',
      summary: '平方根与除法的混合约束。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>定义：平方根、除法与算术运算的混合。</div>
          <Math display formula="q_{y}=\text{round}(\sqrt{t})" />
          <div>
            其中 <Math formula="t" /> 来自前两类约束的输出。
          </div>
          <div>应用：专用于归一化（Normalization）操作。</div>
        </div>
      ),
    },
    {
      icon: 'exp',
      title: 'Ⅳ 类：幂运算约束',
      summary: '包含高开销的幂运算。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>定义：包含高开销的幂运算。</div>
          <Math display formula="q_{y}=\text{round}(\exp(x))" />
          <div>
            应用：由注意力层中的 <Math formula="\text{Softmax}" /> 核心采用。
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="约束建模：LLM 算子的四类特征分类"
      subtitle="Constraint Classification for Optimized Fusion"
      summary="zkGPT 按算子特性将 LLM 计算逻辑划分为四类约束，为后续约束合并与降低证明开销提供清晰路线图。"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={constraintTypesImg} alt="Constraint classification in LLM" />
        </div>

        <div className="relative grid grid-cols-2 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-lg font-semibold text-slate-700">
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
              <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-lg font-semibold text-slate-700">
                    {cards[activeIndex].icon}
                  </div>
                  <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                </div>
                <div className="mt-4">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ConstraintClassificationSlide;
