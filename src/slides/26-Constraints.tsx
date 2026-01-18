import { useState } from 'react';
import { Card, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import constraintsImg from '../assets/slides/constraints-mapping.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const ConstraintsSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '➗',
      title: '算术约束：线性代数的等式化',
      summary: '矩阵运算的代数表达',
      detail:
        '针对占比 90% 以上的矩阵乘法（GEMM）和偏置加法，约束系统将其表示为有限域上的多项式等式，为算术协议批量校验提供数学依据。',
    },
    {
      icon: '📋',
      title: '查表约束：非线性算子的映射',
      summary: '复杂函数的逻辑存根',
      detail:
        '针对 Softmax、GeLU、Rounding 等难以代数化的算子，约束不描述“如何计算”，而是描述“输入输出对必须存在于预定义表中”。',
    },
    {
      icon: '🕸️',
      title: '结构映射：计算图的电路化',
      summary: '拓扑结构的一致性',
      detail:
        '约束系统完整保留 Transformer 层级拓扑。每层输出约束自动成为下一层输入约束，形成环环相扣的逻辑链条。',
    },
    {
      icon: '⚙️',
      title: '约束优化：算子融合与精简',
      summary: '降低证明复杂度的关键',
      detail:
        '通过编译器层优化，将相连算子融合为复合约束，减少中间变量承诺次数，将显著降低证明生成时间。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="原语 3：约束 (Constraints) —— 神经网络的密码学翻译"
      subtitle="Translating AI Architecture into Provable Mathematical Rules"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={constraintsImg} alt="Constraints mapping" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">约束 (Constraints)</strong>
            是连接神经网络逻辑与密码学协议的桥梁：线性运算映射为算术约束，非线性运算映射为查表约束。它构成验证计算完整性的“法律蓝图”。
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

export default ConstraintsSlide;
