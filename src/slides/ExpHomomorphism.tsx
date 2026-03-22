import { ContentImageCardsSlide, Math } from '../core';
import imgFig1 from '../assets/slides/figure1-zkattn-overview.png';

const ExpHomomorphism = () => (
  <ContentImageCardsSlide
    title="步骤二：指数同态性与 b 进制分解"
    subtitle="Exponential Homomorphism & Base-b Decomposition (§5.1)"
    summary={
      <>
        将 Z' 表示为 K 位 b 进制数：Z' = −Σ B^(k) · x^(k)。
        利用 exp(a+b) = exp(a)·exp(b)，将一个大查找表拆分为 K 个小表的乘积，
        每个小表仅需覆盖 [b^(k)] 的值域。
      </>
    }
    image={{
      src: imgFig1,
      alt: 'zkAttn overview from paper Figure 1',
      caption: '论文 Figure 1: zkAttn 协议总览',
      heightClass: 'h-72',
    }}
    cards={[
      {
        icon: '✂️',
        title: 'b 进制分解',
        summary: (
          <Math formula="Z' = -\sum_{k=0}^{K-1} B^{(k)} x^{(k)}" />
        ),
        detail: (
          <>
            将 −z（范围 [0, B)）分解为 K 位：x^(0), x^(1), ..., x^(K-1)，
            其中 B = ∏ b^(k)。每个分段 x^(k) 的取值范围仅为 [0, b^(k))，
            远小于原始范围 B。这一分解可在 O(D) 时间内完成。
          </>
        ),
      },
      {
        icon: '×',
        title: '指数同态性：乘积分解',
        summary: (
          <Math formula="\theta \exp\!\left(\frac{z}{\gamma\sqrt{d}}\right) = \prod_{k} \theta^{(k)} \exp\!\left(\frac{-B^{(k)} x^{(k)}}{\gamma\sqrt{d}}\right)" />
        ),
        detail: (
          <>
            利用 exp 的同态性，原始的指数运算分解为 K 项乘积。
            每项对应一个小查找表 T^(k) = {'{'} (x^(k), ⌊θ^(k) exp(...)⌉) {'}'}，
            表大小仅为 b^(k)。通过 K 个 tlookup 实例并行验证各项。
            最终输出 y = ∏ y^(k) 用 Sumcheck 验证乘积关系。
          </>
        ),
      },
    ]}
    date="2026年3月"
    references='Sun et al. §5.1, Eq. (19)-(25), Figure 1, CCS 2024.'
  />
);

export default ExpHomomorphism;
