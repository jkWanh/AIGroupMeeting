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

const LLMConstraintsSlide = () => {
  const cards: ConstraintCard[] = [
    {
      title: '矩阵乘法 (Matrix Multiplication)',
      image: matrixMulImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>矩阵乘法结果与量化缩放约束：</div>
          <Math display formula="b=a \cdot W" />
          <div className="h-px w-full bg-slate-200" />
          <Math display formula="q_{b}=round\left(\frac{S_{a} \cdot S_{W}}{S_{b}} \cdot a \cdot W\right)" />
        </div>
      ),
    },
    {
      title: '注意力机制 (Attention)',
      image: attnImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>
            输入为每个注意力头的矩阵三元组 <Math formula="(Q_{i}, K_{i}, V_{i})" />，拼接前各注意力头相互独立。
          </div>
          <Math display formula="(Q_{i}, K_{i}, V_{i})" />
          <Math
            display
            formula="P=\underset{i=1, \cdots, h}{Concat}(Softmax(\frac{Q_{i} \cdot K_{i}}{\sqrt{d}}) V_{i})"
          />
          <div className="h-px w-full bg-slate-200" />
          <div className="space-y-3">
            <Math display formula="q_{C}=round\left(\frac{S_{Q} \cdot S_{K}}{S_{C}} q_{Q} \cdot q_{K}\right)" />
            <Math display formula="q_{E}=round\left(\frac{S_{C}}{S_{E} \sqrt{d}} \cdot q_{C}\right)" />
            <Math display formula="q_{E_{max , i}}=max \{q_{E_{i j}}\};\space for\space i=1, \cdots s" />
            <Math
              display
              formula="q_{e_{i j}}=exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\space i=1, \cdots s, j=1, \cdots, i"
            />
            <Math
              display
              formula="q_{s_{i j}}=round\left(\frac{q_{e_{i j}}}{S_{s} \sum_{j=1}^{i} q_{e_{i j}}}\right), for \space i=1, \cdots s, j=1, \cdots, i"
            />
            <Math display formula="q_{P}=round\left(\frac{S_{S} \cdot S_{V}}{S_{P}} q_{S} \cdot q_{V}\right)" />
          </div>
          <div className="text-xs text-slate-500">
            其中 <Math formula="S_{Q}, S_{K}, S_{V}, S_{C}, S_{E}, S_{S}, S_{P}" /> 分别为量化变量{' '}
            <Math formula="q_{Q}, q_{K}, q_{V}, q_{C}, q_{E}, q_{S}, q_{P}" /> 对应的缩放因子。
          </div>
        </div>
      ),
    },
    {
      title: '高斯误差线性单元 (GeLU)',
      image: geluImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>更优近似表达式与约束条件：</div>
          <Math display formula="G=g \cdot \Phi(g)" />
          <Math
            display
            formula="G=\frac{g+|g|}{2}-\mathbb{1}_{|g|>=th} \cdot g \cdot(a \cdot|g|^{2}+b \cdot|g|+c)"
          />
          <div className="h-px w-full bg-slate-200" />
          <div className="space-y-3">
            <Math display formula="s=\mathbb{1}_{\left|q_{g}\right| \geq q_{th }}" />
            <Math
              display
              formula="q_{p}=round\left(\frac{a S_{g}^{2} q_{g}^{2}+b S_{g}\left|q_{g}\right|+c}{S_{p}}\right)"
            />
            <Math display formula="q_{D}=round\left(S_{p} \cdot q_{g} \cdot q_{p}\right)" />
            <Math display formula="q_{G}=\frac{q_{g}+Q_{g}}{2}-s \cdot q_{D}" />
          </div>
          <div className="text-xs text-slate-500">
            其中 <Math formula="Q_{g}=|q_{g}|" />，<Math formula="q_{th}" /> 与 <Math formula="q_{G}" /> 与{' '}
            <Math formula="q_{g}" /> 共用缩放因子 <Math formula="S_{g}" />，且{' '}
            <Math formula="q_{th}=round(th / S_{g})" />。
          </div>
        </div>
      ),
    },
    {
      title: '归一化层 (Normalization)',
      image: layerNormImg,
      detail: (
        <div className="space-y-4 text-sm text-slate-700">
          <div>归一化层计算与量化约束：</div>
          <Math display formula="y_{i j}=\gamma_{j} \cdot \frac{x_{i j}-\mu_{i}}{\sigma_{i}}+\beta_{j}" />
          <div className="h-px w-full bg-slate-200" />
          <div className="space-y-3">
            <Math display formula="q_{\mu_{i}}=round\left(\sum_{j=1}^{d} q_{x_{i j}} / d\right)" />
            <Math display formula="q_{t_{i}}=round\left(\sum_{j=1}^{d}\left(q_{x_{i j}}-q_{\mu_{i}}\right)^{2} / d\right)" />
            <Math display formula="q_{\sigma_{i}}=round\left(\sqrt{q_{t_{i}}}\right)" />
            <Math display formula="q_{s_{i}}=round\left(\frac{q_{x_{i j}}-q_{\mu_{i}}}{S_{s} \cdot q_{\sigma_{i}}}\right)" />
            <Math
              display
              formula="q_{y_{i j}}=round\left(\frac{S_{s} S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot q_{s_{i}}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right)"
            />
          </div>
          <div className="text-xs text-slate-500">
            其中 <Math formula="\mu,\sigma" /> 与量化变量 <Math formula="q_{x}" /> 共用缩放因子{' '}
            <Math formula="S_{x}" />；<Math formula="\beta,\gamma" /> 共用缩放因子 <Math formula="S_{\gamma}" />。
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="LLM 各层的约束条件" subtitle="Constraint in LLM" footerDate="2026年1月">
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
              <img
                src={card.image}
                alt={card.title}
                className="max-h-40 w-full object-contain"
              />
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

export default LLMConstraintsSlide;
