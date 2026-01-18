import { useState } from 'react';
import { Card, Math, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import dilemmaImg from '../assets/slides/Dilemma-3.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const LimitationCommSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '📡',
      title: 'MPC 转换与通讯风暴',
      summary: 'VOLE 协议的带宽瓶颈',
      detail:
        'Mystique 依赖 sVOLE 进行域转换，通讯量随激活值线性增长。在 LLM 每层高达 4096 的隐藏维度下，频繁数据交换让网络带宽先于计算成为瓶颈。',
    },
    {
      icon: '📏',
      title: '参数规模的累积效应',
      summary: '深度与维度的乘法陷阱',
      detail:
        'LLM 的 32+ 层深层结构意味着激活值在内存与网络间反复搬运。每层中间证明数据叠加，使总通讯量在长序列任务中迅速失控。',
    },
    {
      icon: '🧱',
      title: '电路逻辑深度枷锁',
      summary: '逐层证明的串行延迟',
      detail:
        '早期方案如 zkCNN 缺乏对计算图的压缩，证明者必须完成前一层 Sumcheck 后才能进入下一层，导致端到端证明时间线性堆叠。',
    },
    {
      icon: '⏳',
      title: '从分钟级到小时级退化',
      summary: '实时性失效',
      detail:
        '在深度 CNN 上尚可的逐层验证逻辑，面对 LLM 的超长计算链条，会将整体延迟推向小时级，彻底脱离 Token 生成的实时节奏。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="局限性 3：通讯开销与电路深度的双重挑战"
      subtitle="Communication and Latency Bottlenecks in Deep Transformer Architectures"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={dilemmaImg} alt="Communication latency dilemma" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">MPC 与转换成本</strong>：
            Mystique 基于 VOLE，通讯开销与激活值大小成正比。LLM 层数极深、隐藏维度巨大，通讯量随规模迅速增长。
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">缺乏电路压缩</strong>：
            早期方案必须按顺序逐层证明，电路深度 <Math formula="O(L)" /> 使延迟从分钟级上升到小时级。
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

export default LimitationCommSlide;
