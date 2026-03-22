import { ContentCenterSlide, SlideTable } from '../core';

const ComponentBreakdown = () => (
  <ContentCenterSlide
    title="实验结果：zkLLM 在不同规模模型上的开销"
    subtitle="Table 1: Overhead of zkLLM on OPT and LLaMA-2"
    summary="随着模型规模增长，Committing 时间与参数量近似线性增长，但 Proving 时间增长更缓——得益于更大张量对并行计算资源的更高效利用。证明体积始终保持在 200 kB 以内。"
    date="2026年3月"
    references='Sun et al. Table 1, §8, CCS 2024.'
  >
    <SlideTable
      columns={[
        { key: 'model', header: 'Model', headerClassName: 'bg-teal-50 text-teal-800' },
        { key: 'commit', header: 'Commit (s)' },
        { key: 'prove', header: 'Prove (s)' },
        { key: 'proof', header: 'Proof (kB)' },
        { key: 'verify', header: 'Verify (s)' },
        { key: 'mem', header: 'Mem (GB)' },
        { key: 'ppl', header: 'PPL (orig → quant)' },
      ]}
      rows={[
        { model: 'OPT-125M', commit: '11.8', prove: '73.9', proof: '141', verify: '0.34', mem: '1.88', ppl: '26.56 → 26.65' },
        { model: 'OPT-1.3B', commit: '127', prove: '221', proof: '147', verify: '0.90', mem: '3.71', ppl: '16.07 → 16.12' },
        { model: 'OPT-6.7B', commit: '654', prove: '548', proof: '157', verify: '2.08', mem: '15.0', ppl: '12.71 → 12.73' },
        { model: 'OPT-13B', commit: '1,270', prove: '713', proof: '160', verify: '3.71', mem: '22.9', ppl: '12.06 → 12.07' },
        { model: 'LLaMA-2-7B', commit: '531', prove: '620', proof: '183', verify: '2.36', mem: '15.5', ppl: '7.04 → 7.05' },
        { model: 'LLaMA-2-13B', commit: '986', prove: '803', proof: '188', verify: '3.95', mem: '23.1', ppl: '6.52 → 6.53' },
      ]}
    />
  </ContentCenterSlide>
);

export default ComponentBreakdown;
