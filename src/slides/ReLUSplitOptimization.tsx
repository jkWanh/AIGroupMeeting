import { ContentImageCardsSlide, Math } from '../core';
import imgRelu from '../assets/slides/relu-split.png';

const ReLUSplitOptimization = () => (
  <ContentImageCardsSlide
    title="实例：量化 ReLU 的商余数分解"
    subtitle="Example 4.2: ReLU with Rescaling"
    summary={
      <>
        在量化推理中 ReLU 伴随缩放因子 γ：A ← ReLU(Z) = ⌊Z/γ⌋ ⊙ 1(Z ≥ 0)。
        直接构建单一查找表的内存开销为 O(Bγ)，通过商-余数分解可降至 O(B+γ)。
      </>
    }
    image={{
      src: imgRelu,
      alt: 'Quotient-remainder decomposition for ReLU lookup',
      caption: '将单表 O(Bγ) 拆分为双表 O(B+γ)',
    }}
    cards={[
      {
        icon: '📋',
        title: '问题：暴力查表的代价',
        summary: (
          <>
            单表开销 <Math formula="O(B \cdot \gamma)" />
          </>
        ),
        detail: (
          <>
            若直接将所有可能的 (Z, ReLU(Z)) 对编入一张查找表，
            表的大小与输入范围 B 和缩放因子 γ 的乘积成正比。
            当 B 和 γ 均较大时（如 B=2^16, γ=2^16），内存开销不可承受。
          </>
        ),
      },
      {
        icon: '✂️',
        title: '解决：商余数分解 + 双表',
        summary: (
          <>
            分解 Z = γZ&apos; + R，开销降至 <Math formula="O(B{+}\gamma)" />
          </>
        ),
        detail: (
          <>
            将 Z 分解为商 Z&apos; = ⌊Z/γ⌋ 和余数 R = Z − γZ&apos;，
            分别构建两个小查找表并用 Sumcheck 验证算术拼合关系 Z = γZ&apos; + R。
            若 γ 仍过大，可进一步将余数做 K 位 γ^(1/K) 进制分解，每位对应一个 tlookup。
          </>
        ),
      },
    ]}
    date="2026年3月"
    references='Sun et al. Example 4.2, §4, CCS 2024.'
  />
);

export default ReLUSplitOptimization;
