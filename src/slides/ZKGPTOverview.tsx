import { useState } from 'react';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import zkgptImg from '../assets/slides/zkgpt-framework.png';
import proverWorkflowImg from '../assets/slides/zkgpt-prover-workflow.png';

type Pillar = {
  title: string;
  detail: string;
  borderClass: string;
  textClass: string;
};

const ZKGPTOverviewSlide = () => {
  const pillars: Pillar[] = [
    {
      title: '🧮 高效矩阵协议 (Bookkeeping)',
      detail: '针对线性层，采用 Bookkeeping 账本式优化算法，大幅削减矩阵乘法的证明计算量。',
      borderClass: 'border-emerald-300',
      textClass: 'text-emerald-700',
    },
    {
      title: '🔗 约束融合 (Constraint Fusion)',
      detail: '针对非线性层，通过融合多个算子约束，显著降低 Softmax/GELU 等证明冗余开销。',
      borderClass: 'border-indigo-300',
      textClass: 'text-indigo-700',
    },
    {
      title: '🗜️ 电路压缩 (Circuit Squeeze)',
      detail: '通过空间换时间的电路重构，提升证明并行度，使大规模推理生成速度获得物理级加速。',
      borderClass: 'border-rose-300',
      textClass: 'text-rose-700',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showProverWorkflow, setShowProverWorkflow] = useState(false);

  return (
    <SlideWithSummary
      title="zkGPT —— 迈向实时大模型零知识验证"
      summary="zkGPT 通过 Bookkeeping、约束融合与电路压缩，将 GPT-2 完整推理证明时间压缩至 25 秒以内，实现数量级加速。"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={zkgptImg} alt="zkGPT framework" />
        </div>

        <div
          className="rounded-2xl bg-slate-900/80 px-6 py-5 text-slate-100 shadow-sm"
          onMouseEnter={() => setShowProverWorkflow(true)}
          onMouseLeave={() => setShowProverWorkflow(false)}
        >
          <div className="text-center text-2xl font-semibold">
            zkGPT：LLM 零知识证明的性能重大突破
          </div>
          <div className="mt-3 text-sm text-slate-200">
            <div>发表背景：发表于 Usenix Security 2025。</div>
            <div className="mt-2">
              核心成就：在 32 线程 CPU 服务器上，<span className="font-semibold text-white">25 秒</span> 内完成
              GPT-2 全推理证明，速度提升数个数量级。
            </div>
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              className={`rounded-2xl border-2 ${pillar.borderClass} bg-white px-4 py-3 shadow-sm`}
            >
              <div className={`text-sm font-semibold ${pillar.textClass}`}>{pillar.title}</div>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className={`text-lg font-semibold ${pillars[activeIndex].textClass}`}>
                  {pillars[activeIndex].title}
                </div>
                <div className="mt-4 text-sm text-slate-700">{pillars[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>

        {showProverWorkflow && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <img
                src={proverWorkflowImg}
                alt="zkGPT prover workflow"
                className="max-h-[70vh] max-w-[70vw] object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </SlideWithSummary>
  );
};

export default ZKGPTOverviewSlide;
