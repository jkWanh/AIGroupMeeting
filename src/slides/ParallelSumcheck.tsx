import { ContentSplitSlide, SlideImage, Math, InfoCardGrid } from '../core';
import imgSumcheck from '../assets/slides/parallel-sumcheck.png';

const ParallelSumcheck = () => (
  <ContentSplitSlide
    title="tlookup 的并行化实现"
    subtitle="Parallelized Sumcheck for Lookup Verification"
    ratio="0.85fr_1.15fr"
    left={
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage
            src={imgSumcheck}
            alt="Parallel Sumcheck Protocol for tlookup"
            caption="三个等式均为逐元素运算，天然支持 GPU 并行"
            heightClass="h-52"
          />
        </div>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-600">
          <strong>Prover 复杂度</strong>：O(D)（与不做查表验证的基线一致）<br />
          <strong>Verifier 复杂度</strong>：O(log D)<br />
          <strong>通信量</strong>：O(log D)
        </div>
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm space-y-2">
          <div>
            定义辅助向量 <Math formula="A_i = (\beta + S_i)^{-1}" /> 和{' '}
            <Math formula="B_j = (\beta + T_j)^{-1}" />，则 Lemma 4.1 在 β 处的验证可拆解为三个并行等式：
          </div>
        </div>
        <InfoCardGrid
          items={[
            {
              icon: '①',
              title: '全局求和一致性',
              summary: <><Math formula="\sum A_i = \mathbf{m}^\top \mathbf{B}" /></>,
              detail: <>验证有理函数在 β 处的值相等。这是一个向量内积运算，可通过 GPU 归约（reduce）高效计算。</>,
            },
            {
              icon: '②',
              title: '元素级合法性（S 侧）',
              summary: <><Math formula="\mathbf{A} \odot (\beta + \mathbf{S}) = \mathbf{1}" /></>,
              detail: <>验证 A 确实是 (β+S) 的逐元素倒数。Hadamard 积是完全并行的逐元素运算。</>,
            },
            {
              icon: '③',
              title: '元素级合法性（T 侧）',
              summary: <><Math formula="\mathbf{B} \odot (\beta + \mathbf{T}) = \mathbf{1}" /></>,
              detail: <>验证 B 确实是 (β+T) 的逐元素倒数。同样是完全并行的 Hadamard 积运算。</>,
            },
          ]}
          columns={3}
        />
      </>
    }
    date="2026年3月"
    references='Sun et al. §4, Eq. (11)-(14), CCS 2024.'
  />
);

export default ParallelSumcheck;
