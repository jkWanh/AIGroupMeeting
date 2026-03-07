import { useState } from 'react';
import { Math, SlideLayout } from '../components/Theme';

import matrixMulImg from '../assets/slides/matrixMul.png';
import attnImg from '../assets/slides/attn.png';
import geluImg from '../assets/slides/gelu.png';
import layerNormImg from '../assets/slides/layerNorm.png';

type ConstraintCard = {
  title: string;
  image: string;
  detail: React.ReactNode;
};

const ConstraintAfterMergingSlide = () => {
  const cards: ConstraintCard[] = [
    {
      title: '矩阵乘法 (Matrix Multiplication)',
      image: matrixMulImg,
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>该层在融合后维持原有的矩阵乘法计算结构。</div>
        </div>
      ),
    },
    {
      title: '注意力机制 (Attention)',
      image: attnImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>
            将 <Math formula="q_{C}" /> 与 <Math formula="q_{E}" /> 合并、<Math formula="q_{s_{ij}}" /> 与{' '}
            <Math formula="q_{P_{ij}}" /> 合并后，取整约束数量从{' '}
            <Math formula="\frac{3}{2} h s(s+1)+s d" /> 降至 <Math formula="\frac{1}{2} h s(s+1)+s d" />，减少近 30%。
          </div>
          <div className="h-px w-full bg-slate-200" />
          <Math
            display
            formula="\begin{aligned} q_{E} & =round\left(\frac{S_{Q} \cdot S_{K}}{S_{E} \sqrt{d}} \cdot q_{Q} \cdot q_{K}\right) \\ q_{E_{max , i}} & =max\ q_{E_{i j}}, for\ i=1, \cdots s \\ q_{e_{i j}} & =exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\ i=1, \cdots, s, j=1, \cdots, i \\ q_{P_{i j}} & =round\left(\frac{S_{V}\left(q_{e} \cdot q_{V}\right)_{i j}}{S_{P} \sum_{k=1}^{i} q_{e i k}}\right) \end{aligned}"
          />
        </div>
      ),
    },
    {
      title: '高斯误差线性单元 (GeLU)',
      image: geluImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>
            将 <Math formula="q_{D}" /> 与 <Math formula="q_{G}" /> 合并后，取整约束数量从 <Math formula="2sd" /> 降至{' '}
            <Math formula="sd" />，减少近 50%。
          </div>
          <div className="h-px w-full bg-slate-200" />
          <Math
            display
            formula="\begin{aligned} s & =\mathbf{1}_{\left|q_{x}\right| \geq q_{th }} \\ q_{g} & =round\left(\frac{q_{x}+Q_{x}}{2}-s \cdot\left(Q_{x}\left(a \cdot S_{x}^{2} q_{x}^{2}+b \cdot S_{x} Q_{x}+c\right)\right)\right) \end{aligned}"
          />
        </div>
      ),
    },
    {
      title: '归一化层 (Normalization)',
      image: layerNormImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>
            合并 <Math formula="q_{\mu_{i}}" /> 与 <Math formula="q_{t_{i}}" />、<Math formula="q_{s_{i}}" /> 后，
            不再将 <Math formula="q_{\sigma_{i}}" /> 与 <Math formula="q_{y_{ij}}" /> 合并，以避免开销放大。
            取整约束数量从 <Math formula="3s+2sd" /> 降至 <Math formula="s+sd" />，减少近 50%。
          </div>
          <div className="h-px w-full bg-slate-200" />
          <Math
            display
            formula="\begin{aligned} & q_{\sigma_{i}}=round\left(\sqrt{\frac{\sum_{j=1}^{d}\left(q_{x_{i j}} \cdot d-\sum_{j=1}^{d} q_{x_{i j}}\right)^{2}}{d^{2}}}\right) \\ & q_{y_{i j}}=round\left(\frac{S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot \frac{q_{x_{i j} \cdot d}-\sum_{j=1}^{d} q_{x_{i j}}}{q_{\sigma_{i}} \cdot d}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned}"
          />
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="融合后各层约束" subtitle="Constraint after merging" footerDate="2026年1月">
      <div className="relative grid h-full grid-cols-2 gap-4">
        {cards.map((card, idx) => (
          <div
            key={card.title}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm"
          >
            <div className="text-xs font-semibold text-slate-900">{card.title}</div>
            <div className="mt-2 flex flex-1 items-center justify-center">
              <img src={card.image} alt={card.title} className="max-h-40 w-full object-contain" />
            </div>
          </div>
        ))}

        {activeIndex !== null && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
              <div className="mt-4 max-h-[70vh] overflow-auto">{cards[activeIndex].detail}</div>
            </div>
          </div>
        )}
      </div>
    </SlideLayout>
  );
};

export default ConstraintAfterMergingSlide;
