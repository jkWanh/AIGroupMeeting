import React, { useState } from 'react';
import { Card } from '../components/Theme';
import vcnnImg from '../assets/slides/vCNN.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const VCNNsSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🧮',
      title: '多项式程序抽象',
      summary: (
        <>
          <p>QPP 直接在约束中使用多项式。</p>
          <p>卷积被重写为多项式乘积验证。</p>
        </>
      ),
      detail:
        '不同于 QAP 的门级建模，QPP 将卷积表示为两个大维数多项式的乘积关系，显著压缩电路规模。',
    },
    {
      icon: '⚡',
      title: '复杂度量级下降',
      summary: (
        <>
          <p>从 O(l·n) 降至 O(l + n)。</p>
          <p>打破深度 CNN 的“计算墙”。</p>
        </>
      ),
      detail:
        '证明开销仅与输入数据和核大小线性相关，复杂度不再随乘积爆炸。',
    },
    {
      icon: '📈',
      title: '18,000 倍速度飞跃',
      summary: (
        <>
          <p>VGG-16 证明从数天到数分钟。</p>
          <p>首次让大参数 CNN 可验证。</p>
        </>
      ),
      detail:
        '相比同期最先进方案，vCNN 在 VGG-16 上实现 18,000× 提速。',
    },
    {
      icon: '🔍',
      title: '单一算子的极致代价',
      summary: (
        <>
          <p>卷积层极致优化，但非端到端。</p>
          <p>ReLU/Pooling 仍需回退传统电路。</p>
        </>
      ),
      detail:
        'QPP 在卷积层表现完美，但非线性激活需回退传统门电路，限制整体端到端性能。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="vCNN：卷积算子的代数建模突破"
      subtitle="Lee et al., TDSC 2020"
      summary="vCNN (TDSC 2020) 通过 QPP 将卷积验证抽象为多项式乘积，把证明复杂度降至 O(l+n)，在 VGG-16 上实现 18,000× 提速。"
      footerDate="2026年1月"
      references="Seunghwa Lee, Hankyung Ko, Jihye Kim, and Hyunok Oh. vCNN: Verifiable convolutional neural network based on zk-SNARKs. TDSC 2020."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={vcnnImg}
              alt="vCNN comparison"
              caption="对比“传统展开式卷积电路”与 “vCNN 紧凑多项式验证”"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            关键洞见：卷积本质是多项式乘法，证明复杂度从“乘法”转为“加法”。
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

export default VCNNsSlide;
