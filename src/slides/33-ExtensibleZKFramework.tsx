import { useState } from 'react';
import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import frameworkImg from '../assets/slides/extensible_zkp_framework.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
  isChallenge?: boolean;
};

const ExtensibleZKFrameworkSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '⚡',
      title: '基于 VOLE 的算术化基座',
      summary: '高效算术电路引擎。',
      detail:
        '框架集成并改进 Wolverine 协议，利用 VOLE 技术处理卷积与全连接等线性层，实现算术电路下的亚线性通信效率。',
    },
    {
      icon: '🧩',
      title: '规避位分解的非线性优化',
      summary: '代数化关系转换。',
      detail:
        '针对 ReLU、Sigmoid 等非线性算子，放弃位分解路径，转而将其转化为多项式可表达的范围与指数关系，并通过专用查找协议降低计算门槛。',
    },
    {
      icon: '🛠️',
      title: '可扩展的模块化算子库',
      summary: '通用性与灵活适配。',
      detail:
        '提供高度封装的算子组件，平滑支持池化与归一化等复杂结构，并可通过标准接口快速扩展至不同网络架构。',
    },
    {
      icon: '⚠️',
      title: '深层架构下的通信与延迟瓶颈',
      summary: '交互开销与深度墙挑战。',
      detail:
        '在缺乏电路压缩技术时，深层网络仍需频繁跨域交互或生成海量证明数据，导致总体延迟难以满足实时需求。',
      isChallenge: true,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Efficient and Extensible ZKP: 高效可扩展的神经网络 ZKP 通用框架"
      subtitle='Lu et al., "An Efficient and Extensible ZKP Framework for Neural Networks" (2024)'
      summary="该框架构建于 Wolverine (基于 VOLE 的交互式 ZP) 之上，将非线性关系转化为范围与指数约束，并引入改进查找协议以规避位分解开销。"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={frameworkImg} alt="Extensible ZKP framework" />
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

export default ExtensibleZKFrameworkSlide;
