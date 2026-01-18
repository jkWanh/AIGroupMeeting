import React, { useState } from 'react';
import { Card } from '../components/Theme';
import mystiqueImg from '../assets/slides/Mystique.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const MystiqueSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🔄',
      title: '域间无缝转换',
      summary: (
        <>
          <p>zk-edaBits + sVOLE 架桥。</p>
          <p>算术域 ↔ 布尔域极速切换。</p>
        </>
      ),
      detail:
        '通过等值分配位（Extended Doubly-Authenticated Bits），降低非线性激活函数的电路膨胀。',
    },
    {
      icon: '⚖️',
      title: '线性与非线性的最优配比',
      summary: (
        <>
          <p>线性算子留在算术域。</p>
          <p>ReLU/MaxPool 切到布尔域。</p>
        </>
      ),
      detail:
        '分治策略让全模型证明成为可能：矩阵乘法保持高效，非线性以位运算处理。',
    },
    {
      icon: '🚀',
      title: '首个亿级参数规模尝试',
      summary: (
        <>
          <p>支持 ResNet-101 完整证明。</p>
          <p>42.5M 参数，精度几乎无损。</p>
        </>
      ),
      detail:
        '验证深度 101 层残差网络，展示混合协议在大规模模型上的可扩展性。',
    },
    {
      icon: '📡',
      title: '通讯开销与非交互性缺失',
      summary: (
        <>
          <p>VOLE 基于交互协议。</p>
          <p>高延迟场景不友好。</p>
        </>
      ),
      detail:
        '交互轮数与网络延迟成为瓶颈，也推动后续非交互式协议的发展。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Mystique：算术与布尔域的高效混合转换"
      subtitle='Weng et al., "Mystique: Efficient Conversions for ZK Proofs with Applications to ML" (USENIX Security 2021)'
      summary="Mystique (USENIX Security 2021) 提出混合域转换框架，利用 sVOLE 的 zk-edaBits 在算术与布尔域间快速切换，首次支持 ResNet-101 完整证明，但仍受交互性瓶颈影响。"
      footerDate="2026年1月"
      references="Chenkai Weng, Kang Yang, Xiang Xie, Jonathan Katz, and Xiao Wang. Mystique: Efficient conversions for zero-knowledge proofs with applications to machine learning. USENIX Security 2021."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={mystiqueImg}
              alt="Mystique dataflow"
              caption="数据在算术域与布尔域之间穿梭的流程示意"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            算术域与布尔域共存：选择最优域处理不同算子。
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

export default MystiqueSlide;
