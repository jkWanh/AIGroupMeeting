import { ContentCenterSlide, InfoCardGrid, Quote } from '../core';

const TakeawaysSummary = () => (
  <ContentCenterSlide
    title="总结"
    subtitle="Summary of Contributions"
    date="2026年3月"
  >
    <div className="space-y-6 w-full">
      <InfoCardGrid
        columns={3}
        items={[
          {
            icon: '🔍',
            title: 'tlookup',
            summary: 'O(n) 并行查找论证',
            detail:
              '面向深度学习非算术张量运算的查找论证协议。基于有理函数等价（Lemma 4.1），Prover 复杂度 O(n)，无渐进额外开销，三个核心等式均为逐元素运算，完全兼容 GPU 并行。',
          },
          {
            icon: '🧠',
            title: 'zkAttn',
            summary: '注意力机制的专用 ZKP',
            detail:
              '利用 Softmax 位移不变性消除除法 → 指数同态性做 b 进制分解 → K 个 tlookup 并行验证各段 → 归一化容忍检查。在运行时间、内存和精度间取得平衡。',
          },
          {
            icon: '🚀',
            title: '13B 规模实验验证',
            summary: 'Prove < 15 min, Proof < 200 kB',
            detail:
              '基于 CUDA 的全并行化实现。OPT-13B: 713 s proving, 160 kB proof, 22.9 GB memory。LLaMA-2-13B: 803 s proving, 188 kB proof。困惑度增加 < 0.01。',
          },
        ]}
      />
      <Quote cite="Sun, Li, Zhang — zkLLM, CCS 2024">
        zkLLM is the first zero-knowledge proof tailored for LLMs, enabling proof
        generation for 13-billion-parameter models in under 15 minutes with
        negligible accuracy loss.
      </Quote>
    </div>
  </ContentCenterSlide>
);

export default TakeawaysSummary;
