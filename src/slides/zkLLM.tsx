import { useState } from 'react';
import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import zkllmImg from '../assets/slides/zkllm_ccs.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
  isChallenge?: boolean;
};

const ZKLLMSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '⚡',
      title: 'tlookup 并行化张量查找',
      summary: '消除非线性算子开销。',
      detail:
        '针对 GELU、SwiGLU 等激活函数设计并行 lookup 协议，实现零渐进式额外开销，并与深度学习张量结构原生兼容。',
    },
    {
      icon: '🧠',
      title: 'zkAttn 注意力机制优化',
      summary: '跨越注意力机制瓶颈。',
      detail:
        '通过数学特性规约，绕过注意力机制中多变量输入导致的表格爆炸难题，在保持高精度的同时显著降低内存占用与证明生成时间。',
    },
    {
      icon: '🏎️',
      title: 'GPU 全并行 CUDA 实现',
      summary: '13B 规模模型的工业级支持。',
      detail:
        '基于 CUDA 全并行化实现，支持 130 亿参数模型（如 Llama-2-13B），生成证明小于 200 KB，验证仅需 1-3 秒。',
    },
    {
      icon: '⚠️',
      title: '大规模查找与通信挑战',
      summary: '性能奇异点与复用瓶颈。',
      detail:
        '尽管实现规模突破，Prover 计算与通信带宽要求仍高；超大虚拟表需昂贵子表承诺，跨层权重重用的数学简化尚未最优，单 Token 仍需数分钟。',
      isChallenge: true,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="zkLLM：首个百亿级参数 LLM 专用 ZKP 框架"
      subtitle='Sun et al., "zkLLM: Zero Knowledge Proofs for Large Language Models" (CCS 2024)'
      summary="zkLLM (CCS 2024) 通过并行化 tlookup 与专用 zkAttn，CUDA 全并行实现，将 13B 规模模型证明生成压缩至 15 分钟以内。"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={zkllmImg} alt="zkLLM pipeline" />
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

export default ZKLLMSlide;
