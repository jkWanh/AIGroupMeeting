import { ContentSplitSlide, SlideImage, Math, InfoCardGrid } from '../core';
import imgShift from '../assets/slides/softmax-shift-invariance.png';

const ShiftInvariance = () => (
  <ContentSplitSlide
    title="步骤一：利用位移不变性消除除法"
    subtitle="Shift-Invariance of Softmax (§5.1)"
    ratio="1fr_1fr"
    left={
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage
            src={imgShift}
            alt="Shift-invariance of Softmax"
            caption="对每行减去常数 ẑ 使分母恰好为 1"
            heightClass="h-auto max-h-56"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm space-y-2">
          <div>
            定义 <Math formula="\hat{z} = \gamma\sqrt{d} \cdot \ln\!\left(\sum_j \exp\!\left(\frac{z_j}{\gamma\sqrt{d}}\right)\right)" />，
            由 Softmax 的位移不变性：
          </div>
          <div>
            <Math formula="s(\mathbf{z}) = s(\mathbf{z} - \hat{z}) = \exp\!\left(\frac{z_i - \hat{z}}{\gamma\sqrt{d}}\right)" />
          </div>
        </div>
      </div>
    }
    right={
      <InfoCardGrid
        items={[
          {
            icon: '🔑',
            title: '关键简化',
            summary: <>Softmax 退化为 Y = exp(Z&apos;)</>,
            detail: <>令 Z' = Z − ⌊ẑ⌉·1^T，则 Softmax 的输出等价于对 Z' 逐元素取指数。这将多变量问题转化为逐元素的单变量运算——但 ẑ 的计算高度非算术（涉及 log-sum-exp），不可直接验证。</>,
          },
          {
            icon: '🔄',
            title: '反向验证策略',
            summary: <>不验证 ẑ，而验证 Y 的行和 = θ</>,
            detail: <>Prover 直接声明 ẑ 的值。Verifier 不验证 ẑ 本身，而是检查最终输出 Y 的每行之和是否等于 θ（量化后的归一化常数）。若 ẑ 不正确，行和必然偏离 θ，验证失败。允许误差 ε_attn 以容纳量化舍入。</>,
          },
        ]}
      />
    }
    date="2026年3月"
    references='Sun et al. §5.1, Eq. (17)-(18), CCS 2024.'
  />
);

export default ShiftInvariance;
