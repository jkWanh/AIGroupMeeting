import { ContentImageCardsSlide } from '../core';
import imgLookup from '../assets/slides/lookup-sequential-vs-parallel.png';

const LookupArgBackground = () => (
  <ContentImageCardsSlide
    title="传统查找论证的局限性"
    subtitle="Limitations of Existing Lookup Arguments"
    summary="现有查找论证方案基于单变量多项式，需要排序或排列构造，这与深度学习中 GPU 并行计算的范式根本矛盾。"
    image={{
      src: imgLookup,
      alt: 'Sequential vs Parallel lookup complexity',
      caption: '传统方案 O(n log n) 串行 vs tlookup O(n) 并行',
      heightClass: 'h-52',
    }}
    cards={[
      {
        icon: '📋',
        title: '查找论证的形式化定义',
        summary: <>给定 S ∈ F^D 和 T ∈ F^N，证明 S ⊆ T</>,
        detail:
          '查找论证（Lookup Argument）的核心任务：Prover 持有秘密张量 S，需向 Verifier 证明 S 的每个元素都存在于双方共知的查找表 T 中。对于非线性函数 f，构造 T = {(x, f(x))} 即可将正确性验证归约为集合包含关系。',
      },
      {
        icon: '🔗',
        title: '串行瓶颈：排序/排列依赖',
        summary: 'Lasso、cq 等方案复杂度 O(n log n)',
        detail:
          '现有方案（如 Lasso [Setty et al.]、cq [Eagen et al.]）需对输入进行排序或构建置换证明，这些操作本质串行，时间复杂度 O(n log n)，无法有效利用 GPU 的 SIMT 并行架构。',
      },
      {
        icon: '📈',
        title: 'LLM 规模下的不可行性',
        summary: '非算术运算次数 n 可达十亿级',
        detail:
          '在 13B 参数的 LLM 中，单次推理涉及的非算术运算次数 n 可达数十亿。O(n log n) 的排序开销加上无法 GPU 并行化，使得传统方案在 LLM 场景下完全不可行。',
      },
    ]}
    date="2026年3月"
    references='Sun et al. §3.5, CCS 2024.'
  />
);

export default LookupArgBackground;
