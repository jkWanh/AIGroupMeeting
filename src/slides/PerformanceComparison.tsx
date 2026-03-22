import { ContentSplitSlide, SlideImage, InfoCardGrid } from '../core';
import imgFig4 from '../assets/slides/figure4-zkllm-vs-zkml.png';

const PerformanceComparison = () => (
  <ContentSplitSlide
    title="与 zkML 的性能对比"
    subtitle="Figure 4: zkLLM vs zkML Proving Time"
    ratio="1fr_1fr"
    left={
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SlideImage
          src={imgFig4}
          alt="Figure 4: zkLLM vs zkML proving time comparison"
          caption="Figure 4: Proving Time 对比（红色为 zkML OOM 估计值）"
          heightClass="h-72"
        />
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
          zkML 是此前首个实现 GPT-2（1.5B）可验证推理的方案。
          在相同硬件条件（A100 40GB）下，zkML 在超过 1.5B 参数时内存溢出（OOM）。
          zkLLM 将可验证推理规模扩展了约 <strong>10 倍</strong>，
          在可比规模下实现约 <strong>50 倍</strong>的证明速度提升。
        </div>
        <InfoCardGrid
          items={[
            {
              icon: '📊',
              title: '规模提升',
              summary: <>1.5B → 13B（约 10 倍）</>,
              detail: <>zkML 在 OPT-1.3B 上需 ~5,000 s 证明时间，处理更大模型时 OOM。zkLLM 在 OPT-13B 上仅需 713 s，得益于 tlookup 的 O(n) 复杂度和全 CUDA 并行化。</>,
            },
            {
              icon: '⚡',
              title: '速度提升',
              summary: <>相同模型约 50 倍加速</>,
              detail: <>在 OPT-1.3B 上，zkML 需 ~5,000 s，zkLLM 仅需 221 s。加速主要来自：(1) tlookup 消除了排序瓶颈；(2) Sumcheck 协议保持张量结构，支持 GPU 并行；(3) zkAttn 避免了 Softmax 的暴力查表。</>,
            },
          ]}
        />
      </>
    }
    date="2026年3月"
    references='Sun et al. Figure 4, §8, CCS 2024.'
  />
);

export default PerformanceComparison;
