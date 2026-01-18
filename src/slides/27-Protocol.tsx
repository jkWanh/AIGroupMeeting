import { useState } from 'react';
import { Card, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import protocolImg from '../assets/slides/protocol-engine.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const ProtocolSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '⚖️',
      title: '验证引擎：交互式法官',
      summary: '基于承诺的真伪判定',
      detail:
        '协议是黑盒流程。Verifier 发起数学挑战，Prover 基于承诺生成响应，用于判定约束是否成立，而无需暴露 Witness 明文。',
    },
    {
      icon: '🔀',
      title: '混合架构：算理分治',
      summary: '“快慢道”分流处理',
      detail:
        '单一协议难以覆盖 LLM 全部算子。系统拆解计算图，把不同性质算子派发给最擅长处理它的子协议引擎。',
    },
    {
      icon: '➕',
      title: '代数路径：线性运算验证',
      summary: '批量化的等式检查',
      detail:
        '针对矩阵乘法等密集线性运算，通过多项式恒等测试在承诺域批量验证数以亿计的加法与乘法门约束。',
    },
    {
      icon: '🔎',
      title: '查表路径：非线性逻辑验证',
      summary: '关系归属证明',
      detail:
        '针对激活函数等非线性逻辑，通过集合成员证明机制确认输入输出对是否存在于预定义合法映射表中。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="原语 4：协议 (Protocol) —— 零知识验证引擎"
      subtitle="Hybrid Validation Engine for Arithmetic and Lookup Constraints"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={protocolImg} alt="Protocol engine" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">协议 (Protocol)</strong>
            是执行验证的数学引擎：它接收约束作为规则、承诺作为证据，通过交互或非交互式转换判定计算正确性。
            zkGPT 采用混合协议架构，将线性运算交给代数协议、非线性算子交给查表协议，实现整体验证开销的亚线性化。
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

export default ProtocolSlide;
