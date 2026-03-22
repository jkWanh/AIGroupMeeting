import { ContentCenterSlide, InfoCardGrid } from '../core';

const ZkLLMMilestone = () => (
  <ContentCenterSlide
    title="zkLLM：关键性能指标概览"
    subtitle="Key Results at a Glance"
    date="2026年3月"
    references='Sun et al. Table 1, CCS 2024.'
  >
    <div className="space-y-5 w-full">
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-sm leading-relaxed text-slate-700 shadow-sm text-center">
        zkLLM 将零知识可验证推理的规模从此前 zkML 的 ~1.5B（GPT-2 级别）
        提升至 <strong>13B 参数</strong>（OPT-13B / LLaMA-2-13B），
        在相同硬件（A100 40GB）上实现约 <strong>50 倍加速</strong>。
      </div>
      <InfoCardGrid
        columns={4}
        items={[
          {
            icon: '⏱️',
            title: 'Prover Time',
            summary: <>OPT-13B: 713 s</>,
            detail: <>13B 模型的完整推理证明生成在 15 分钟以内。LLaMA-2-13B 为 803 s。Commit 模型参数另需约 20 min（一次性）。</>,
          },
          {
            icon: '📦',
            title: 'Proof Size',
            summary: <>160–188 kB</>,
            detail: <>证明体积与模型规模近似无关（OPT-125M: 141 kB → OPT-13B: 160 kB），得益于 Hyrax 承诺的 O(√D) 通信复杂度。</>,
          },
          {
            icon: '✅',
            title: 'Verifier Time',
            summary: <>1–4 s</>,
            detail: <>Verifier 仅需执行 O(log D) 复杂度的 Sumcheck 校验和 O(√D) 的承诺验证，数秒内完成，且不泄露任何模型参数信息（Theorem 7.4）。</>,
          },
          {
            icon: '🎯',
            title: 'Perplexity',
            summary: <>增加 {'<'} 0.01</>,
            detail: <>在 C4 数据集上，OPT-13B 困惑度从 12.06 → 12.07，LLaMA-2-13B 从 6.52 → 6.53。量化引入的精度损失可忽略。</>,
          },
        ]}
      />
    </div>
  </ContentCenterSlide>
);

export default ZkLLMMilestone;
