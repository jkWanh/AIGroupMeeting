import React, { useState } from 'react';
import { Card } from '../components/Theme';
import zenImg from '../assets/slides/zen.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const ZENSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🔢',
      title: '约束导向的量化算法',
      summary: (
        <>
          <p>R1CS 友好型量化。</p>
          <p>符号位分组降低非线性开销。</p>
        </>
      ),
      detail:
        '提出面向 R1CS 约束系统优化的量化方案，在精度损失极低的前提下减少电路中的非线性操作。',
    },
    {
      icon: '🧬',
      title: 'SIMD 式并行打包',
      summary: (
        <>
          <p>交织编码（Stranded Encoding）。</p>
          <p>8-bit 整数打包进单个域元素。</p>
        </>
      ),
      detail:
        '类似 SIMD 的编码技术在不增加额外提取成本的情况下提升吞吐量。',
    },
    {
      icon: '⚖️',
      title: '精度与推理的双重保障',
      summary: (
        <>
          <p>准确率证明 + 单样本推理证明。</p>
          <p>兼顾模型 IP 与用户隐私。</p>
        </>
      ),
      detail:
        '提供两种证明模式，适配不同应用场景：模型评估与具体推理验证。',
    },
    {
      icon: '⚡',
      title: '15.35× 约束精简',
      summary: (
        <>
          <p>平均减少 15.35× R1CS 约束。</p>
          <p>最高可达 22.19×。</p>
        </>
      ),
      detail:
        '编译器自动化优化显著降低证明生成开销，使复杂 CNN 的 ZK 推理更可行。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="ZEN：可验证神经网络推理的优化编译器"
      subtitle='Feng et al., "ZEN: An Optimizing Compiler for Verifiable, Zero-Knowledge Neural Network Inferences" (2021)'
      summary="ZEN (2021) 作为首个优化编译器，引入 R1CS 友好量化与交织编码，平均减少 15.35× 约束（最高 22.19×），显著降低证明开销。"
      footerDate="2026年1月"
      references="Boyuan Feng, Lianke Qin, Zhenfei Zhang, Yufei Ding, and Shumo Chu. ZEN: An optimizing compiler for verifiable, zero-knowledge neural network inferences. 2021."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={zenImg}
              alt="ZEN overview"
              caption="编译器层级优化显著减少 R1CS 约束数量"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            系统层级改进：数据表示与量化策略迎合底层约束系统。
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {items.map((item, idx) => (
              <Card key={item.title} title={undefined}>
                <div
                  className="relative h-full min-h-[170px]"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div className="flex items-center gap-3 text-slate-900">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                      {item.icon}
                    </div>
                    <div className="text-base font-semibold">{item.title}</div>
                  </div>
                  <div className="mt-3 text-sm text-slate-600 space-y-2">{item.summary}</div>
                  <div className="mt-3 text-xs text-slate-400">悬停查看更多</div>
                </div>
              </Card>
            ))}
          </div>
          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                    {items[activeIndex].icon}
                  </div>
                  <div className="text-base font-semibold text-slate-900">{items[activeIndex].title}</div>
                </div>
                <div className="mt-3 text-sm text-slate-700">{items[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ZENSlide;
