import { SectionSlide } from '../core';

const InterludeSoftmax = () => (
  <SectionSlide
    number="3.1"
    title="Softmax 函数的多变量性：为何 tlookup 不够用"
    subtitle="The Multivariate Challenge of Softmax"
    bullets={[
      'Softmax 是多变量函数：s(z)_i = exp(z_i) / Σ_j exp(z_j)，每个输出不仅取决于 z_i，还取决于同行所有其他输入。这与 ReLU/GELU 等单变量激活函数本质不同。',
      '直接应用 tlookup 需要枚举所有可能的输入向量组合构建查找表——这在维度 n（序列长度）下导致 O(B^n) 级别的表大小，完全不可行。',
      'zkAttn 的设计策略：利用 Softmax 自身的数学性质（位移不变性 + 指数同态性）将多变量问题分解为多个单变量子问题，再用 tlookup 逐个处理。',
    ]}
    date="2026年3月"
    references='Sun et al. §5, CCS 2024.'
  />
);

export default InterludeSoftmax;
