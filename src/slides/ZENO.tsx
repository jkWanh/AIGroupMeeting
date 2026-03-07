import React, { useState } from 'react';
import { Card } from '../components/Theme';
import zenoImg from '../assets/slides/zeno.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const ZENOSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🏷️',
      title: '类型驱动的优化导向',
      summary: (
        <>
          <p>保留张量维度与隐私语义。</p>
          <p>电路生成前识别可优化路径。</p>
        </>
      ),
      detail:
        '通过 ZENO 语言结构保留高层语义，指导编译器执行更激进的电路合并与简化。',
    },
    {
      icon: '🧶',
      title: '打破层间同步墙',
      summary: (
        <>
          <p>Knit Encoding 并行调度。</p>
          <p>削弱标量级依赖与同步。</p>
        </>
      ),
      detail:
        '并行化调度策略显著提升硬件利用率，为大规模电路提供更宽的并行空间。',
    },
    {
      icon: '⚙️',
      title: '激进的电路精简',
      summary: (
        <>
          <p>隐私与张量驱动优化。</p>
          <p>减少冗余约束与开销。</p>
        </>
      ),
      detail:
        '利用类型信息深度定制 zkSNARK 电路结构，最小化证明成本。',
    },
    {
      icon: '⚡',
      title: '8.5 倍端到端提速',
      summary: (
        <>
          <p>VGG16 证明时间压缩至 48 秒。</p>
          <p>从 6 分钟降至秒级。</p>
        </>
      ),
      detail:
        '实测显示端到端提速显著，使深度网络证明进入可用阶段。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="ZENO：基于类型系统的全栈 ZK 优化框架"
      subtitle='Feng et al., "ZENO: A Type-based Optimization Framework for ZK NN Inference" (ASPLOS 2024)'
      summary="ZENO (ASPLOS 2024) 引入类型系统保留高层语义，并通过 Knit Encoding 并行调度实现 8.5× 端到端提速，将 VGG16 证明时间缩短至 48 秒。"
      footerDate="2026年1月"
      references="Boyuan Feng, Zheng Wang, Yuke Wang, Shu Yang, and Yufei Ding. ZENO: A type-based optimization framework for zero knowledge neural network inference. ASPLOS 2024."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={zenoImg}
              alt="ZENO compiler flow"
              caption="编译器从高层语义到并行电路的转化流程示意"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            Knit Encoding 把电路森林变成并行高速路。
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

export default ZENOSlide;
