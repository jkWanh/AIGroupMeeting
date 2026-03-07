import { useState } from 'react';
import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import lookupVsOtherImg from '../assets/slides/lookupvsother.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: React.ReactNode;
  isChallenge?: boolean;
};

const WhyLookupSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🧩',
      title: '二进制分解与算术仿真',
      summary: 'zkCNN (CCS 2021)',
      detail: (
        <>
          方法：通过位分解将算术域元素拆解为位，模拟逻辑门处理 ReLU。
          <br />
          致命缺陷：每个数值需多次约束（如 16/32 位），门数量线性倍增，LLM 亿级激活值下证明极慢。
        </>
      ),
    },
    {
      icon: '🔄',
      title: '混合域转换与布尔模拟',
      summary: 'Mystique (USENIX Security 2021)',
      detail: (
        <>
          方法：基于 VOLE 协议实现算术与布尔电路转换，模拟浮点运算。
          <br />
          致命缺陷：浮点逻辑门数量巨大，MPC 风格协议对网络带宽极度敏感，通信成为瓶颈。
        </>
      ),
    },
    {
      icon: '📉',
      title: '数值迭代与函数近似',
      summary: 'Floating-Point SNARKs (S&P 2024)',
      detail: (
        <>
          方法：使用泰勒级数或牛顿迭代在电路内模拟高精度浮点运算。
          <br />
          致命缺陷：迭代带来大量连续乘法，电路深度急剧上升，精度与延迟难以平衡。
        </>
      ),
    },
    {
      icon: '📑',
      title: '排序与迭代逼近优化',
      summary: 'Scalable ZK (USENIX Security 2024)',
      detail: (
        <>
          方法：结合基于排序的证明与迭代，优化 Sigmoid 等函数。
          <br />
          致命缺陷：排序复杂度为 <Math formula="O(m \log m)" />，相比 zkGPT 采用的 Lasso(
          <Math formula="O(m)" />) 线性开销，在高频非线性调用下仍过于沉重。
        </>
      ),
      isChallenge: true,
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="非线性算子证明路径对比：从仿真到查表"
      subtitle="The Road to Efficient Non-linear Layers: Why Lookup Protocols?"
      summary="面对 GELU、Softmax 等非线性算子，仿真、布尔模拟和迭代近似在电路规模、通信或复杂度上触顶；查表协议是实现线性复杂度验证的关键路径。"
      footerDate="2026年1月"
      references={
        <>
          Tianyi Liu, Xiang Xie, and Yupeng Zhang. Zkcnn: Zero knowledge proofs for convolutional neural network
          predictions and accuracy. CCS 2021.
          <br />
          Chenkai Weng, Kang Yang, Xiang Xie, Jonathan Katz, and Xiao Wang. Mystique: Efficient conversions for
          Zero-Knowledge proofs with applications to machine learning. USENIX Security 2021.
          <br />
          Jens Ernstberger, Chengru Zhang, Luca Ciprian, Philipp Jovanovic, and Sebastian Steinhorst. Zero-knowledge
          location privacy via accurate floating point snarks. arXiv:2404.14983, 2024.
          <br />
          Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng, Yuan Zhang, Haomiao Yang, and Tianwei Zhang. Scalable
          zero-knowledge proofs for non-linear functions in machine learning. USENIX Security 2024.
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={lookupVsOtherImg} alt="Lookup vs other approaches" />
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
                    <div className="text-sm font-semibold text-red-600">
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
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                    {cards[activeIndex].icon}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-red-600">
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

export default WhyLookupSlide;
