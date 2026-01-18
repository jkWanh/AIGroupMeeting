import { useState } from 'react';
import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import batchMatrixImg from '../assets/slides/batchMatrix.png';

const BatchedMatrixProofSlide = () => {
  const [isMathOpen, setIsMathOpen] = useState(false);

  const cards = [
    {
      icon: '🧩',
      title: '跨层拓扑独立性',
      summary: '拓扑解耦，消除层间串行等待。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            原理：利用承诺机制，将 <Math formula="M" /> 个子电路在拓扑上完全解耦。
          </div>
          <div>收益：消除层间串行等待，为矩阵层横向合并铺路。</div>
        </div>
      ),
    },
    {
      icon: '🚀',
      title: '批量 Sumcheck 引擎',
      summary: '一次交互校验完整 3D 张量。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>改进：泛化 Thaler 单目标协议，一次交互校验完整 3D 张量乘积关系。</div>
          <div>指标：显著降低交互轮数与验证者计算负担。</div>
        </div>
      ),
    },
    {
      icon: '🧮',
      title: '通用 Bookkeeping 加速',
      summary: '迁移快速 MLE 到批处理规模。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            特性：将快速 MLE 计算迁移至 <Math formula="M \times n \times m" /> 张量规模。
          </div>
          <div>结果：批处理模式下簿记表计算仍保持高效率。</div>
        </div>
      ),
    },
  ];

  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="矩阵乘法电路压缩 —— 批处理多矩阵证明协议"
      subtitle="Batched Matrix Multiplication Proof"
      summary="zkGPT 通过矩阵拼接与批量 Sumcheck，将传统 Thaler 协议的多次矩阵乘法证明压缩为单次批处理证明，显著降低交互与验证开销。"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={batchMatrixImg} alt="Batched matrix proof" />
        </div>

        <div
          className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-700 shadow-sm"
          onMouseEnter={() => setIsMathOpen(true)}
          onMouseLeave={() => setIsMathOpen(false)}
        >
          <div className="font-semibold text-slate-900">核心数学推导</div>
          <div className="mt-3 text-xs text-slate-500">
            矩阵拼接建模与线性组合规约公式（悬浮查看完整推导）
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveCardIndex(idx)}
              onMouseLeave={() => setActiveCardIndex(null)}
            >
              <Card className="h-full">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <span className="text-lg">{card.icon}</span>
                  {card.title}
                </div>
                <div className="mt-2 text-xs text-slate-500">{card.summary}</div>
              </Card>
            </div>
          ))}

          {activeCardIndex !== null && (
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <span className="text-2xl">{cards[activeCardIndex].icon}</span>
                  {cards[activeCardIndex].title}
                </div>
                <div className="mt-4">{cards[activeCardIndex].detail}</div>
              </div>
            </div>
          )}
        </div>

        {isMathOpen && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="text-lg font-semibold text-slate-900">核心数学推导</div>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div>
                  矩阵拼接建模：将 <Math formula="M" /> 个矩阵 <Math formula="A_{i}, B_{i}" /> 拼接为三维张量{' '}
                  <Math formula="A \in \mathbb{F}^{M \times n \times m}" /> 与{' '}
                  <Math formula="B \in \mathbb{F}^{M \times m \times k}" />。
                </div>
                <Math
                  display
                  formula="V_{1}(i\|j\|p)=\sum_{c \in\{0,1\}^{\log m}} A(i\|j\|c)\cdot B(i\|c\|p)"
                />
                <div>
                  线性组合规约：验证者给出 <Math formula="\alpha, \beta" />，将{' '}
                  <Math formula="\tilde{V}_{1}(r_{1})" /> 与 <Math formula="\tilde{V}_{1}(r_{2})" /> 融合为单个和检验等式：
                </div>
                <Math
                  display
                  formula="\alpha \cdot \tilde{V}_{1}\left(r_{1}\right)+\beta \cdot \tilde{V}_{1}\left(r_{2}\right)=\sum_{c \in\{0,1\}^{\log m}}[\alpha \tilde{A}\left(r'\| r_{x}'\| c\right) \tilde{B}\left(r'\| c\| r_{y}'\right)+\beta \tilde{A}\left(r''\| r_{x}''\| c\right) \tilde{B}\left(r''\| c\| r_{y}''\right)]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </SlideWithSummary>
  );
};

export default BatchedMatrixProofSlide;
