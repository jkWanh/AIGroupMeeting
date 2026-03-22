import { ContentImageCardsSlide, Math } from '../core';
import imgTlookup from '../assets/slides/tlookup-intuition.png';

const TlookupIntuition = () => (
  <ContentImageCardsSlide
    title="tlookup 的核心思想：有理函数等价"
    subtitle="Lemma 4.1: Rational Function Equivalence"
    summary={
      <>
        <strong>Lemma 4.1 [Setty 2023]</strong>：S ⊂ T 当且仅当存在计数器向量 m
        使得两侧的有理函数恒等：∑ 1/(X+S_i) = ∑ m_i/(X+T_i)。
        Verifier 只需随机选取一个点 X=β 验证等式，由 Schwartz-Zippel 引理保证可靠性。
      </>
    }
    image={{
      src: imgTlookup,
      alt: 'Rational function pole equivalence',
      caption: '集合包含关系 S ⊆ T 等价于有理函数恒等式',
      heightClass: 'h-52',
    }}
    cards={[
      {
        icon: '📐',
        title: '核心引理（Lemma 4.1）',
        summary: (
          <Math formula="\sum_{i} \frac{1}{X{+}S_i} = \sum_{j} \frac{m_j}{X{+}T_j}" />
        ),
        detail: (
          <>
            给定 S ∈ F^D 和 T ∈ F^N，S ⊂ T 当且仅当存在 m 使得上述有理函数恒等式成立。
            其中 m_j = |{'{'} i : S_i = T_j {'}'}| 记录了 S 中各元素在 T 中的出现次数。
            m 可在 O(D) 时间内通过简单计数构造。
          </>
        ),
      },
      {
        icon: '🎲',
        title: '随机点验证（Schwartz-Zippel）',
        summary: (
          <>
            Verifier 随机选取 <Math formula="\beta \sim \mathbb{F}" />，在单点验证等式
          </>
        ),
        detail: (
          <>
            Verifier 发送随机挑战 β，Prover 只需在 X=β 处证明等式成立。
            若 S ⊄ T，则两侧作为有理函数不恒等，由 Schwartz-Zippel 引理，
            在随机点处等式成立的概率不超过 O(D/|F|) ≈ 2^(-254)（使用 BLS12-381 曲线）。
          </>
        ),
      },
    ]}
    date="2026年3月"
    references='Sun et al. §4, Lemma 4.1, CCS 2024. 原始引理来自 Setty 2023.'
  />
);

export default TlookupIntuition;
