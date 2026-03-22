import { SectionSlide } from '../core';

const InterludeZkLLM = () => (
  <SectionSlide
    number="1.2"
    title="zkLLM 的三项核心贡献"
    subtitle="Core Contributions of zkLLM"
    bullets={[
      'tlookup：面向深度学习非算术张量运算的并行化查找论证（lookup argument），Prover 复杂度 O(n)，无渐进额外开销，完全兼容 GPU 并行。',
      'zkAttn：专为注意力机制设计的 ZKP 协议，利用 Softmax 的位移不变性和指数同态性，在运行时间、内存占用和精度之间取得平衡。',
      '工程实现：基于 CUDA 的全并行化实现，支持高达 13B 参数的 LLM，证明生成 < 15 min，证明体积 < 200 kB，Verifier 验证 < 4 s。',
    ]}
    date="2026年3月"
    references='Sun et al. §1: Contributions, CCS 2024.'
  />
);

export default InterludeZkLLM;
