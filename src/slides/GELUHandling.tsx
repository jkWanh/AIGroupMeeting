import { ContentImageCardsSlide } from '../core';
import imgGelu from '../assets/slides/gelu-activations.png';

const GELUHandling = () => (
  <ContentImageCardsSlide
    title="tlookup 的通用性：GELU、SwiGLU 等激活函数"
    subtitle="§6.1.2: Handling Modern Activation Functions"
    summary="现代 LLM 普遍使用 GELU 和 SwiGLU 替代 ReLU。tlookup 的查表机制对函数形式无感知，只需更换查找表内容即可覆盖任意单变量非算术运算。"
    image={{
      src: imgGelu,
      alt: 'GELU and SwiGLU activation functions',
      caption: '不同激活函数的 tlookup 处理策略',
      heightClass: 'h-52',
    }}
    cards={[
      {
        icon: '📐',
        title: 'GELU 与 SwiGLU 的处理',
        summary: 'GELU(z) = z·Φ(z) ≈ z·Sigmoid(1.702z)',
        detail:
          'GELU 涉及高斯误差函数，SwiGLU 涉及 Sigmoid。论文指出 Sigmoid 可通过 Softmax([z, 0]) 的形式归约为 zkAttn 处理，从而避免单独的大查找表。对于直接使用 tlookup 的情况，只需替换查找表中的函数值即可。',
      },
      {
        icon: '🔄',
        title: 'tlookup 的函数无关性',
        summary: '任意 f: X → Y 均可处理',
        detail:
          'tlookup 验证的是 S ⊆ T 这一集合包含关系，不涉及 T 中函数的具体形式。对任意可量化的单变量函数 f，构造 T = {(x, f(x)) : x ∈ X} 即可完成验证。唯一约束是量化后的值域大小需可控。',
      },
    ]}
    date="2026年3月"
    references='Sun et al. §6.1.2, CCS 2024.'
  />
);

export default GELUHandling;
