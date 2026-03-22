import { ContentSplitSlide, SlideImage, Math, InfoCardGrid } from '../core';
import imgFig3 from '../assets/slides/figure3-llm-structure.png';

const AttentionReview = () => (
  <ContentSplitSlide
    title="注意力机制回顾"
    subtitle="Attention Mechanism in LLMs (§3.2)"
    ratio="0.8fr_1.2fr"
    left={
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage
            src={imgFig3}
            alt="LLM typical structure from paper Figure 3"
            caption="论文 Figure 3: LLM 典型结构"
            heightClass="h-72"
          />
        </div>
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm space-y-2">
          <div>
            <Math formula="\text{Attention}(Q,K,V) = \text{Softmax}\!\left(\frac{QK^\top}{\sqrt{d}}\right) \cdot V" />
          </div>
          <div>
            Q, K, V 分别由输入 X 经线性投影得到。多头注意力最终拼接各头输出并投影：
            <Math formula="O = \text{Concat}_i(\text{Attention}(Q_i, K_i, V_i)) \cdot W_O" />
          </div>
        </div>
        <InfoCardGrid
          items={[
            {
              icon: '✅',
              title: '算术部分（已有方案）',
              summary: <>QK^T 和 Y·V 是矩阵乘法</>,
              detail: <>矩阵乘法是纯算术运算，可直接使用针对矩阵乘法优化的 Sumcheck 协议验证（§6.1.1），Prover 时间 O(mn+np)，低于计算本身的复杂度。</>,
            },
            {
              icon: '❌',
              title: '非算术瓶颈（本章重点）',
              summary: <>Softmax 是多变量非算术运算</>,
              detail: <>Softmax 对每行做指数运算并归一化：每个输出依赖同行所有输入。在 CNN 中 Softmax 仅出现在输出层，但在 LLM 中每个 Transformer 层都有，需要专门的 zkAttn 协议处理。</>,
            },
          ]}
        />
      </>
    }
    date="2026年3月"
    references='Sun et al. §3.2, Eq. (2)(4), CCS 2024.'
  />
);

export default AttentionReview;
