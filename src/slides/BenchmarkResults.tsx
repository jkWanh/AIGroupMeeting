import { ContentSplitSlide, SlideImage, InfoCardGrid } from '../core';
import imgFig5 from '../assets/slides/figure5-zkattn-overhead.png';

const BenchmarkResults = () => (
  <ContentSplitSlide
    title="精度验证：量化对模型性能的影响"
    subtitle="Perplexity Analysis on C4 Dataset"
    ratio="1fr_1fr"
    left={
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SlideImage
          src={imgFig5}
          alt="Figure 5: zkAttn overhead vs sequence length"
          caption="Figure 5: zkAttn 开销随序列长度的变化"
          heightClass="h-auto max-h-72"
        />
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
          实验配置：γ = 2^16（数据和参数缩放因子），K = 5 个 tlookup（每个大小 2^16），
          L = 3 个最低有效段截断。总 L1 误差约 10^(-2)，
          与半精度浮点数（FP16）的舍入误差相当。
        </div>
        <InfoCardGrid
          items={[
            {
              icon: '📊',
              title: '困惑度几乎无损',
              summary: <>PPL 增加 {'<'} 0.1（大模型 {'<'} 0.01）</>,
              detail: <>在 C4 数据集上，OPT-13B 的困惑度从 12.06 增至 12.07（增加 0.01），LLaMA-2-13B 从 6.52 增至 6.53（增加 0.01）。随着模型规模增大，量化对精度的影响反而更小。</>,
            },
            {
              icon: '🔒',
              title: '零知识性保证',
              summary: <>Theorem 7.4: 计算不可区分性</>,
              detail: <>基于 Pedersen 承诺和零知识 Sumcheck 变体，存在模拟器 S 使得真实视图与理想视图对任意 PPT 对手计算不可区分。Verifier 除推理结果外不获取任何模型参数信息。</>,
            },
          ]}
        />
      </>
    }
    date="2026年3月"
    references='Sun et al. §8, Table 1, Theorem 7.4, CCS 2024.'
  />
);

export default BenchmarkResults;
