import { ContentImageCardsSlide } from '../core';
import imgZkLimitations from '../assets/slides/zk-limitations.png';

const ZKLimitations = () => (
  <ContentImageCardsSlide
    title="现有 ZKP 方案应用于 LLM 的技术瓶颈"
    subtitle="Why Existing ZKP Schemes Fall Short for LLMs"
    summary="通用 ZKP 框架缺乏对 LLM 张量结构的优化，而 CNN 专用方案无法处理 LLM 特有的非算术运算和多变量注意力机制。"
    image={{
      src: imgZkLimitations,
      alt: 'ZKP technique stack comparison',
      caption: '不同 ZKP 方案的适用范围与局限',
      heightClass: 'h-52',
    }}
    cards={[
      {
        icon: '🐢',
        title: '通用 ZKP 框架：并行化不足',
        summary: 'PLONK 等基于单变量多项式的方案本质串行',
        detail:
          '通用框架（如 PLONK、Groth16）将计算编码为算术电路，无法感知张量结构，也不支持 GPU 并行。对于 LLM 的数十亿级参数规模，证明生成时间不可接受。',
      },
      {
        icon: '🧩',
        title: 'CNN 专用方案：算子缺失',
        summary: 'zkCNN 等仅覆盖卷积层和 ReLU',
        detail:
          'zkCNN 等先前工作针对卷积神经网络设计，无法高效处理 LLM 中大量的非算术运算（如 GELU、SwiGLU）以及多变量 Softmax 注意力机制——后者在 CNN 中仅出现于输出层，但在 LLM 中跨多个层频繁使用。',
      },
    ]}
    date="2026年3月"
    references='Sun et al. §1, CCS 2024.'
  />
);

export default ZKLimitations;
