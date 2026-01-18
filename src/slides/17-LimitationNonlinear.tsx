import { useState } from 'react';
import { Card, Math, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import dilemmaImg from '../assets/slides/Dilemma-1.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const LimitationNonlinearSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🧩',
      title: '算子范式不匹配',
      summary: '卷积 vs. 注意力机制',
      detail:
        '早期工作如 vCNN/zkCNN 深度优化了固定拓扑的线性点积，但 LLM 核心的自注意力涉及动态运算与高阶非线性归一化，现有“专用电路”在 Transformer 架构下性能骤降。',
    },
    {
      icon: '📉',
      title: '近似计算困局',
      summary: '多项式近似的代数极限',
      detail:
        '使用泰勒展开等方法模拟指数/倒数运算时，为维持精度必须引入高阶项，导致电路逻辑深度呈几何级数增长，直接击穿服务器计算阈值。',
    },
    {
      icon: '📊',
      title: '查找表规模瓶颈',
      summary: '静态表的扩展性挑战',
      detail:
        '传统查找表方案要求证明开销与表大小线性相关。针对 LLM 精度要求的超大查找表会导致承诺成本超过计算本身，形成严重的“内存墙”。',
    },
    {
      icon: '⚠️',
      title: '误差累积效应',
      summary: '深层网络中的精度崩塌',
      detail:
        '在 32 层甚至 96 层的深层架构中，非线性近似误差会随层级堆叠放大，最终导致模型输出逻辑混乱或产生幻觉。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="局限性 1：LLM算子的精度与效率陷阱"
      subtitle="Theoretical Gap between CNN-optimized ZKP and Transformer Requirements"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={dilemmaImg} alt="Nonlinear dilemma" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">卷积 vs. 注意力</strong>
            ：vCNN 和 zkCNN 是专为 CNN（卷积神经网络）设计的。卷积是线性的点积运算，非常适合 GKR 或算术电路。
            然而，LLM 的核心是 自注意力机制（Self-Attention），涉及大量 <Math formula="QK^T" /> 的动态矩阵乘法，这些老框架缺乏高效的电路表示。
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
          <strong className="text-slate-900">复杂的激活函数</strong>
          ：CNN 常用 ReLU，而 LLM 使用 <strong>Softmax</strong>、<strong>LayerNorm</strong> 和 <strong>GeLU</strong>。
            这些算子包含指数、倒数和平方根。在这些早期论文中，处理这些算子通常需要极高的精度损失或生成海量的查找表，无法支撑 LLM 规模的连续计算。
          </div>

          <div className="grid grid-cols-2 gap-4">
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
          </div>

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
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

export default LimitationNonlinearSlide;
