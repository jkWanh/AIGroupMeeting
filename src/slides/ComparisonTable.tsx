import { ContentCenterSlide, SlideTable } from '../core';

const ComparisonTable = () => (
  <ContentCenterSlide
    title="zkAttn 开销与序列长度的关系"
    subtitle="§8.1: Impact of Sequence Length on zkAttn Overhead"
    summary="与整体开销不同，zkAttn 的开销受序列长度影响显著，因为注意力机制的计算量取决于 Q/K/V 的维度（与序列长度成正比），而非模型参数量。论文 Figure 5 详细展示了这一关系。"
    date="2026年3月"
    references='Sun et al. §8.1, Figure 5, CCS 2024.'
  >
    <div className="space-y-4 w-full">
      <SlideTable
        columns={[
          { key: 'metric', header: '对比维度', headerClassName: 'bg-teal-50 text-teal-800' },
          { key: 'zkml', header: 'zkML (OPT-1.3B)' },
          { key: 'zkllm_small', header: 'zkLLM (OPT-1.3B)' },
          { key: 'zkllm_large', header: 'zkLLM (OPT-13B)' },
        ]}
        rows={[
          { metric: 'Proving Time', zkml: '~5,000 s', zkllm_small: '221 s', zkllm_large: '713 s' },
          { metric: 'Memory', zkml: 'OOM (>40 GB)', zkllm_small: '3.71 GB', zkllm_large: '22.9 GB' },
          { metric: 'Proof Size', zkml: 'N/A', zkllm_small: '147 kB', zkllm_large: '160 kB' },
          { metric: 'Verifier Time', zkml: 'N/A', zkllm_small: '0.90 s', zkllm_large: '3.71 s' },
        ]}
      />
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-600">
        <strong>注</strong>：zkML 数据来自 Figure 4 中的对比实验（相同硬件：AMD EPYC 7413 + A100 40GB）。
        zkML 在 OPT-1.3B 以上规模 OOM，红色数据点为估计值。
      </div>
    </div>
  </ContentCenterSlide>
);

export default ComparisonTable;
