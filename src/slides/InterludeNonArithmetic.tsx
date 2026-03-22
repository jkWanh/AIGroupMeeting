import { SectionSlide } from '../core';

const InterludeNonArithmetic = () => (
  <SectionSlide
    number="2.1"
    title="非算术运算：ZKP 应用于深度学习的核心挑战"
    subtitle="Non-Arithmetic Operations in Deep Learning"
    bullets={[
      'Sumcheck 协议可高效验证算术张量运算（矩阵乘法等），但 LLM 中大量存在的激活函数（ReLU、GELU、SwiGLU）和 Softmax 属于非算术运算，无法直接用算术电路表达。',
      '传统解决方案——查找论证（Lookup Arguments）：将函数的所有合法输入-输出对编入查找表 T，证明实际计算 S ⊆ T。但现有方案（Lasso、cq 等）依赖排序或排列构造，本质串行，复杂度 O(n log n)。',
      '目标：设计一种保持张量结构、支持完全并行化、且不引入渐进额外开销的查找论证协议。',
    ]}
    date="2026年3月"
    references='Sun et al. §1-2, CCS 2024.'
  />
);

export default InterludeNonArithmetic;
