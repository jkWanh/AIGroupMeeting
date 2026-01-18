import { useState } from 'react';
import { Card, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import dilemmaImg from '../assets/slides/Dilemma-2.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const LimitationMemorySlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🏔️',
      title: '规模量级的降维打击',
      summary: 'Million vs. Billion',
      detail:
        'ResNet-50 (~25M 参数) 与 Llama-2-7B (~7000M 参数) 之间存在近 300 倍量级差异。早期方案未预见如此高密度参数规模，底层存储结构在 LLM 场景失效。',
    },
    {
      icon: '🕳️',
      title: 'MSM 运算的算力黑洞',
      summary: '权重承诺的计算成本',
      detail:
        '证明者必须对每层权重生成承诺。对 7B 模型意味着极高维度 MSM，其计算开销随参数量线性增长，预处理阶段耗时失控。',
    },
    {
      icon: '🚨',
      title: '内存占用的指数级溢出',
      summary: '常规服务器的硬件极限',
      detail:
        '大规模权重的 FFT 与 MSM 需要巨大中间状态，内存占用远超 128GB RAM 的常规服务器承载能力，缺乏分块加载机制导致频繁 OOM。',
    },
    {
      icon: '🏗️',
      title: '技术断层：解耦机制缺失',
      summary: '线性耦合的束缚',
      detail:
        '在 Zen, Scaling 及 Mystique 发表时，亚线性查找协议（如 Lasso）尚未普及，证明开销被锁定在参数规模线性枷锁中。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="局限性 2：参数量级的“内存爆炸”与承诺瓶颈"
      subtitle="The Scalability Crisis: From Million-scale CNNs to Billion-scale LLMs"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={dilemmaImg} alt="Memory wall dilemma" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">规模差异</strong>
            ：早期研究如 ZEN、Scaling 及 Mystique 主要针对百万级参数模型，而 LLM 已跨入十亿级量级。
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">承诺开销</strong>
            ：传统方案要求证明者对所有权重进行多项式承诺，导致 7B 模型在承诺阶段产生的内存占用与 MSM 耗时足以令常规服务器崩溃。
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

export default LimitationMemorySlide;
