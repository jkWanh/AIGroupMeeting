import { useState, type ReactNode } from 'react';
import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import scalableImg from '../assets/slides/scalable_zk_usenix.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: ReactNode;
  isChallenge?: boolean;
};

const ScalableZKSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '📖',
      title: '查表范式的系统化重构',
      summary: '查表逻辑替代复杂计算。',
      detail: (
        <>
          针对 LLM 推理中大比例非线性开销，将指数、除法等运算转化为在预计算表中验证{' '}
          <Math formula="(x, f(x))" /> 存在性，避免昂贵的位分解与布尔电路评估。
        </>
      ),
    },
    {
      icon: '🏗️',
      title: '分级构建块架构',
      summary: '自底向上的模块化设计。',
      detail: (
        <>
          定义数字分解、比较、截断、Msnzb 四类构建块，将大位宽输入拆解为小位宽段，把查表规模降至{' '}
          <Math formula="2^5 \sim 2^{12}" />，确保协议可行性。
        </>
      ),
    },
    {
      icon: '⚡',
      title: '均摊复杂度突破',
      summary: '前所未有的执行效率。',
      detail: (
        <>
          基础构建块在均摊设置下拥有 <Math formula="O(1)" /> 乘法复杂度；Softmax 证明效率提升 179 倍，
          通信开销较 Mystique 降低 1.2~4.8 倍。
        </>
      ),
    },
    {
      icon: '⚠️',
      title: 'LLM 场景下的扩展挑战',
      summary: '算法复杂度与算子适配局限。',
      detail: (
        <>
          查表或排序方案复杂度通常为 <Math formula="O(m \log m)" />。在 LLM 海量激活值场景下逊于 Lasso 的{' '}
          <Math formula="O(m)" />；对 Attention 大规模矩阵乘法缺乏深度优化。
        </>
      ),
      isChallenge: true,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Scalable ZK：基于查表机制的非线性证明框架"
      subtitle='Hao et al., "Scalable Zero-knowledge Proofs for Non-linear Functions in Machine Learning" (USENIX Security 2024)'
      summary="Scalable ZK (USENIX Security 2024) 以查表逻辑替代算术-布尔转换，系统性提升 ReLU、Sigmoid、Softmax 等非线性算子的验证效率。"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={scalableImg} alt="Scalable ZK architecture" />
          </div>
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
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                    {card.icon}
                  </div>
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        card.isChallenge ? 'text-red-600' : 'text-slate-900'
                      }`}
                    >
                      {card.title}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{card.summary}</div>
                  </div>
                </div>
              </Card>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                    {cards[activeIndex].icon}
                  </div>
                  <div>
                    <div
                      className={`text-lg font-semibold ${
                        cards[activeIndex].isChallenge ? 'text-red-600' : 'text-slate-900'
                      }`}
                    >
                      {cards[activeIndex].title}
                    </div>
                    <div className="mt-1 text-sm text-slate-500">{cards[activeIndex].summary}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700">
                  {cards[activeIndex].detail}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ScalableZKSlide;
