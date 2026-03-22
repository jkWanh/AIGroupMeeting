import { ContentCenterSlide, InfoCardGrid } from '../core';

const FutureWork = () => (
  <ContentCenterSlide
    title="局限性与未来研究方向"
    subtitle="Limitations & Open Problems"
    date="2026年3月"
    references='Sun et al. §8, CCS 2024.'
  >
    <div className="space-y-5 w-full">
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-600 shadow-sm text-center">
        zkLLM 实现了 13B 参数 LLM 的零知识可验证推理，但在以下方面仍存在开放问题。
      </div>
      <InfoCardGrid
        columns={3}
        items={[
          {
            icon: '🔄',
            title: '自回归生成',
            summary: '当前仅验证单次前向传播',
            detail:
              'zkLLM 验证的是给定 prompt 的单次完整前向推理。LLM 的实际使用涉及逐 token 自回归生成，需要将多步推理的证明高效链接，涉及增量证明（incremental proof）的设计。',
          },
          {
            icon: '📈',
            title: '更大规模模型（70B+）',
            summary: '单卡内存为主要瓶颈',
            detail:
              '13B 模型在 A100 40GB 上需 23.1 GB 内存。70B+ 模型超出单卡容量，需要多卡分布式 ZKP 方案——涉及跨设备的承诺拼接和 Sumcheck 协议的分布式化。',
          },
          {
            icon: '⏱️',
            title: 'Prover 延迟',
            summary: '13B 模型需 ~12 分钟',
            detail:
              '当前 Prover 时间（OPT-13B: 713 s）对离线审计可接受，但实时 API 服务要求秒级延迟。硬件加速（FPGA/ASIC）、递归证明聚合是可能的方向。',
          },
        ]}
      />
    </div>
  </ContentCenterSlide>
);

export default FutureWork;
