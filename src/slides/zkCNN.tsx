import React, { useState } from 'react';
import { Card } from '../components/Theme';
import zkcnnImg from '../assets/slides/zkCNN.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const ZkCNNSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🏗️',
      title: '摒弃通用性，追求极致专用',
      summary: (
        <>
          <p>专用 GKR 电路对齐卷积拓扑。</p>
          <p>避免 R1CS 映射带来的冗余。</p>
        </>
      ),
      detail:
        '利用 GKR 层次化电路的结构优势，为卷积层设计完全匹配的验证电路，显著减少证明冗余。',
    },
    {
      icon: '⚙️',
      title: 'FFT 与卷积的深度融合',
      summary: (
        <>
          <p>新型 Sumcheck 针对频域结构。</p>
          <p>利用循环结构避免状态爆炸。</p>
        </>
      ),
      detail:
        '针对 FFT 场景重构 Sumcheck 求值逻辑，充分利用数据的 circulant structure。',
    },
    {
      icon: '⏱️',
      title: '从“分钟级”迈向“秒级”',
      summary: (
        <>
          <p>VGG-16 证明仅需 88.3 秒。</p>
          <p>比 vCNN 快 34×。</p>
        </>
      ),
      detail:
        '首次在不到 1.5 分钟完成 1500 万参数模型验证，使大规模 CNN 证明进入可用阶段。',
    },
    {
      icon: '🏁',
      title: '证明开销的物理极限',
      summary: (
        <>
          <p>证明者时间复杂度降至 O(C)。</p>
          <p>证明速度接近原始计算。</p>
        </>
      ),
      detail:
        '线性证明者时间与卷积计算成本同步，打破“证明远慢于计算”的传统认知。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="zkCNN：GKR 协议引领的卷积层级效率革命"
      subtitle='Xie et al., "zkCNN: Zero Knowledge Proofs for Convolutional Neural Networks" (CCS 2021)'
      summary="zkCNN (CCS 2021) 为卷积与 FFT 定制 Sumcheck 与 GKR 电路，实现线性证明者时间，VGG-16 证明仅需 88.3 秒，比 vCNN 快 34×。"
      footerDate="2026年1月"
      references="Tianyi Liu, Xiang Xie, and Yupeng Zhang. zkCNN: Zero-knowledge proofs for convolutional neural network predictions and accuracy. CCS 2021."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={zkcnnImg}
              alt="zkCNN GKR alignment"
              caption="卷积展开与 GKR 分层验证结构对齐示意"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            针对固定拓扑算子定制 Sumcheck，可让证明速度接近计算速度。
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

export default ZkCNNSlide;
