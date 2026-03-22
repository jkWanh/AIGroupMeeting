import { SectionSlide } from '../core';

const InterludeEngineering = () => (
  <SectionSlide
    number="4.1"
    title="工程优化：从理论协议到 13B 模型的实际部署"
    subtitle="Engineering Optimizations for Scalability"
    bullets={[
      'zkAttn 的理论设计需解决有限域运算中的显存和精度问题：缩放因子 γ = 2^16，Softmax 输入的动态范围 B 可达 2^64，直接分段会导致查找表过大或精度损失严重。',
      '核心约束：单张 A100 GPU（40GB 显存）内完成 13B 参数模型的证明生成，同时将困惑度（Perplexity）劣化控制在 0.1 以内。',
      '论文提出三项关键优化：高/低有效段截断、LayerNorm 的链式查表、以及基于误差界的动态容忍检查。',
    ]}
    date="2026年3月"
    references='Sun et al. §5.1.1, §6, §7, CCS 2024.'
  />
);

export default InterludeEngineering;
