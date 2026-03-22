import { ContentImageCardsSlide, Math } from '../core';
import imgOpt from '../assets/slides/three-optimizations.png';

const ThreeOptimizations = () => (
  <ContentImageCardsSlide
    title="三项关键工程优化"
    subtitle="§5.1.1, §6.1.3: Truncation, Chaining, Error Tolerance"
    summary={
      <>
        通过对 K 个分段中的高位和低位段分别优化，以及对 LayerNorm 采用链式查表策略，
        zkLLM 在不显著增加误差的前提下大幅压缩了查找表大小和内存消耗。
      </>
    }
    image={{
      src: imgOpt,
      alt: 'Three optimization strategies',
      caption: '高/低有效段截断 + 链式查表 + 动态误差容忍',
    }}
    cards={[
      {
        icon: '✂️',
        title: '高/低有效段截断（§5.1.1）',
        summary: (
          <>
            高位段 <Math formula="y^{(k)} = \mathbf{1}\{x^{(k)}{=}0\}" />，低位段 <Math formula="y^{(k)} \approx 1" />
          </>
        ),
        detail: (
          <>
            最高 M 个有效段：若 x^(k) {'>'} 0，exp 值趋近于 0，直接用指示函数替代查找表。
            最低 L 个有效段：exp 值趋近于 1，视为常数。
            实验配置：K=5 个 tlookup（每个大小 2^16），其中 L=3 个最低段被截断。
          </>
        ),
      },
      {
        icon: '⛓️',
        title: 'LayerNorm 的链式查表（§6.1.3）',
        summary: '平方根与倒数的复合运算',
        detail:
          'LayerNorm 涉及 1/√(Var[x]+ε) 这一复合非算术运算。zkLLM 将其拆分为两步顺序 tlookup：第一步做可验证的下采样（缩小值域），第二步在缩小后的值域上执行量化复合运算，避免构建覆盖全值域的巨大查找表。',
      },
      {
        icon: '📏',
        title: '动态误差容忍（§7.1）',
        summary: (
          <>
            行和允许在 <Math formula="[\theta{-}E,\; \theta{+}E]" /> 范围内浮动
          </>
        ),
        detail: (
          <>
            量化引入的舍入误差使 Softmax 行和无法精确等于 θ。
            论文推导了严格的误差界 ε_attn（Theorem 7.1），Verifier 允许行和在容忍范围内，
            通过 tlookup 验证 ŷ ∈ T_R = [θ−E, θ+E]。
          </>
        ),
      },
    ]}
    ratio="0.85fr_1.15fr"
    date="2026年3月"
    references='Sun et al. §5.1.1, §6.1.3, §7.1, CCS 2024.'
  />
);

export default ThreeOptimizations;
