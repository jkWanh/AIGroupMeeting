import { useState } from 'react';
import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import zkmlImg from '../assets/slides/zkml_eurosys.png';
import SlideWithSummary from './SlideWithSummary';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
  isChallenge?: boolean;
};

const ZKMLSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🧱',
      title: '多元算子支持',
      summary: '扩展至 Transformer 与扩散模型。',
      detail:
        '设计变量除法、Softmax 与非线性查找表等 Gadgets，使支持模型从 CNN 扩展至 Transformer 与扩散模型。',
    },
    {
      icon: '🤖',
      title: '自动布局与成本估算',
      summary: '最高提升 131% 执行性能。',
      detail:
        '引入硬件感知布局优化器，模拟 CPU/RAM 成本模型决定电路大小与网格布局，最高提升 131% 的执行性能。',
    },
    {
      icon: '🎯',
      title: '极致精度保持',
      summary: '精度损失控制在 0.01% 内。',
      detail:
        '采用定点数表示张量并优化缩放因子，在实现大规模证明加速的同时，将推理精度损失控制在 0.01% 以内。',
    },
    {
      icon: '⚠️',
      title: '参数规模与内存墙挑战',
      summary: 'GPT-2 单 Token 仍需约 1 小时。',
      detail:
        '高度依赖 Plonkish 约束系统，处理百亿参数承诺面临极大内存瓶颈（证明 GPT-2 需 1TB RAM）。即便优化到极致，单个 GPT-2 Token 仍需约 1 小时。',
      isChallenge: true,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="ZKML：面向现实级 ML 推理的优化系统"
      subtitle='Chen et al., "ZKML: An Optimizing System for ML Inference in Zero-Knowledge Proofs" (EuroSys 2024)'
      summary="ZKML (EuroSys 2024) 通过将 TensorFlow 模型转化为 halo2 证明系统电路，首次支持 GPT-2、ImageNet 级视觉模型与推荐系统的零知识推理。"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={zkmlImg} alt="ZKML compiler architecture" />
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
                <div className="mt-4 text-sm text-slate-700">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ZKMLSlide;
