# 插图制作指南

## 文件存放与命名

所有图片放在 `src/assets/slides/` 目录下，使用 **小写短横线命名**（kebab-case），格式 PNG。

替换占位图时，在对应 slide 文件中将 `placeholder('...')` 替换为实际图片路径：

```tsx
// 替换前
import { placeholder } from '../assets/placeholder';
src: placeholder('某个描述')

// 替换后
import myImage from '../assets/slides/my-image.png';
src: myImage
```

---

## 一、论文截图（共 4 张）

直接从论文 PDF 截取对应图表，裁切干净即可。

### 1. `figure1-zkattn-overview.png`

| 字段 | 内容 |
|------|------|
| **来源** | 论文 Figure 1（第 3 页上方） |
| **内容** | zkAttn 协议总览流程图：Q/K → Z → Z' → b-ary 分段 → K 个 exp → ∏ → Y → 归一化检查 |
| **用于 slide** | `ExpHomomorphism.tsx` |
| **截图范围** | 整个 Figure 1，包含标题 "Overview of zkAttn for (2)" |

### 2. `figure3-llm-structure.png`

| 字段 | 内容 |
|------|------|
| **来源** | 论文 Figure 3（第 3 页右侧） |
| **内容** | LLM 典型结构图：embedding → L 层 (Attention + MLP) → output |
| **用于 slide** | `AttentionReview.tsx` |
| **截图范围** | 整个 Figure 3，包含标题 "Typical structure of LLMs" |

### 3. `figure4-zkllm-vs-zkml.png`

| 字段 | 内容 |
|------|------|
| **来源** | 论文 Figure 4（第 11 页左下） |
| **内容** | 对数坐标下 zkLLM vs zkML 的 Proving Time 对比折线图，红色标记为 OOM 估计值 |
| **用于 slide** | `PerformanceComparison.tsx` |
| **截图范围** | 整个 Figure 4，包含标题和图例 |

### 4. `figure5-zkattn-overhead.png`

| 字段 | 内容 |
|------|------|
| **来源** | 论文 Figure 5（第 11 页，可能在附录或紧接 §8.1 之后） |
| **内容** | zkAttn 开销随序列长度变化的三组曲线（Proving Time / Memory / Proof Size） |
| **用于 slide** | `BenchmarkResults.tsx` |
| **截图范围** | 整个 Figure 5，包含标题和子图 |

---

## 二、AI 生图（共 7 张）

使用 AI 图像生成工具（如 Midjourney、DALL-E、Flux 等）。

**统一风格要求**：学术论文插图风格（academic paper figure style）。白色背景，黑色线条为主，少量颜色用于区分元素。无装饰性元素，无阴影/渐变/3D 效果。所有标注使用 serif 字体（如 Times/Computer Modern）。线条清晰、标注精确，类似 LaTeX/TikZ 绘制的效果。

### 5. `zk-limitations.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ZKLimitations.tsx` |
| **表达内容** | 三类 ZKP 方案的适用范围对比 |
| **提示词** | Academic paper figure. A table-style comparison of three ZKP approaches in three columns with black borders: Column 1 "General-purpose ZKP (PLONK, Groth16)" lists "arithmetic circuit, no parallelism, O(n log n)"; Column 2 "CNN-specialized (zkCNN)" lists "convolution + ReLU, no Softmax, no multi-head attention"; Column 3 "LLM-specialized (zkLLM)" lists "tlookup + zkAttn, O(n), fully parallel". Column 3 highlighted with light gray background. White background, black serif text, minimal line art, no decorative elements. Scientific diagram style similar to LaTeX TikZ output. |

### 6. `tlookup-intuition.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `TlookupIntuition.tsx` |
| **表达内容** | Lemma 4.1 的直观图示：集合包含关系与有理函数极点的对应 |
| **提示词** | Academic paper figure with two panels side by side. Left panel: Venn diagram showing set S = {1,3,5,7} as subset of T = {1,2,3,4,5,6,7,8}, drawn with thin black circles, elements as small dots with integer labels. Right panel: coordinate axes labeled X and f(X), plotting the rational function sum of 1/(X+S_i) with vertical dashed lines at poles x = -S_i, and the weighted sum m_j/(X+T_j) overlaid showing equality. Black ink on white background, serif font labels, thin lines, no color except light gray shading for set S. Academic mathematical illustration style. |

### 7. `lookup-sequential-vs-parallel.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `LookupArgBackground.tsx` |
| **表达内容** | 传统 lookup（串行排序）vs tlookup（并行向量运算）的计算模式对比 |
| **提示词** | Academic paper figure comparing two computation models side by side, labeled (a) and (b). Panel (a) "Sequential Lookup": n elements flowing through a single sorting step (depicted as a funnel narrowing to one lane), then sequential verification, labeled "O(n log n), single-threaded". Panel (b) "tlookup": n elements processed simultaneously across p parallel lanes, labeled "O(n), SIMD-parallel". Black line art on white background, thin arrows indicating data flow, serif font annotations with complexity notations. No color, no decoration. Style of a systems architecture diagram in an academic paper. |

### 8. `parallel-sumcheck.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ParallelSumcheck.tsx` |
| **表达内容** | tlookup 的三个并行等式验证 |
| **提示词** | Academic paper figure showing three verification equations as parallel computation blocks, arranged vertically and labeled (1), (2), (3). Block (1): "Global sum: sum(A_i) = m^T B" with a vector reduce diagram. Block (2): "Element-wise: A ⊙ (β+S) = 1" with paired element arrows. Block (3): "Element-wise: B ⊙ (β+T) = 1" with paired element arrows. A vertical brace on the right labeled "All O(n), embarrassingly parallel". Black line art, white background, mathematical notation in serif/italic font. Diagram style consistent with cryptographic protocol papers. |

### 9. `softmax-shift-invariance.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ShiftInvariance.tsx` |
| **表达内容** | Softmax 位移不变性的推导链 |
| **提示词** | Academic paper figure showing a horizontal chain of matrix transformations with rightward arrows. Step 1: matrix Z (m×n grid with sample values). Arrow labeled "−ẑ·1^T". Step 2: matrix Z' (shifted, all entries ≤ 0). Arrow labeled "element-wise exp". Step 3: matrix Y (positive entries). Arrow labeled "row sum". Step 4: column vector ŷ with annotation "check: ŷ ≈ θ". Below the chain, a single line: "Softmax(z) = Softmax(z − ẑ) = exp(z − ẑ) when sum(exp(z−ẑ))=1". Black ink on white, matrices drawn as grids with thin borders, serif math font. No color except optional light gray cell fills to show value magnitude. |

### 10. `relu-split.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ReLUSplitOptimization.tsx` |
| **表达内容** | 量化 ReLU 的商-余数分解策略 |
| **提示词** | Academic paper figure with two rows. Top row labeled "Naive": single large lookup table T of size O(B·γ), drawn as a long rectangle with many cells, annotated "memory-prohibitive". Bottom row labeled "Decomposition": input Z splits into quotient Z' = floor(Z/γ) and remainder R = Z − γZ', each verified by a small lookup table T_Q of size O(B) and T_R of size O(γ), connected by the equation Z = γZ' + R verified via sumcheck. Black line art, white background, serif annotations, tables drawn as small grids. Arrow from top to bottom labeled "decompose". Academic schematic style. |

### 11. `gelu-activations.png`

| 字段 | 内容 |
|------|------|
| **用于 slide** | `GELUHandling.tsx` |
| **表达内容** | ReLU、GELU、SwiGLU 三种激活函数曲线对比 |
| **建议** | 此图更适合用 Python matplotlib 绘制，代码如下 |

```python
import matplotlib.pyplot as plt
import numpy as np
from scipy.special import erf

x = np.linspace(-4, 4, 500)
relu = np.maximum(0, x)
gelu = 0.5 * x * (1 + erf(x / np.sqrt(2)))
swish = x / (1 + np.exp(-x))

fig, ax = plt.subplots(figsize=(5, 3.5))
ax.plot(x, relu, 'k-', linewidth=1.2, label='ReLU')
ax.plot(x, gelu, 'k--', linewidth=1.2, label='GELU')
ax.plot(x, swish, 'k:', linewidth=1.2, label='Swish (SwiGLU basis)')
ax.set_xlabel('$z$', fontsize=11)
ax.set_ylabel('$f(z)$', fontsize=11)
ax.legend(frameon=False, fontsize=9)
ax.set_xlim(-4, 4)
ax.set_ylim(-1, 4)
ax.axhline(0, color='gray', linewidth=0.5)
ax.axvline(0, color='gray', linewidth=0.5)
ax.spines['top'].set_visible(False)
ax.spines['right'].set_visible(False)
plt.tight_layout()
plt.savefig('gelu-activations.png', dpi=200, bbox_inches='tight')
```

---

## 三、可选图片（有则更好，无也可接受）

以下 slide 的占位图重要性较低，若时间有限可暂不制作：

### 12. `three-optimizations.png`（可选）

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ThreeOptimizations.tsx` |
| **表达内容** | 三项优化的示意：高位截断（exp→0）、低位截断（exp→1）、链式查表（两步 tlookup） |
| **建议** | 可用 Mermaid 或手绘，也可 AI 生图 |
| **提示词** | Academic paper figure with three horizontally arranged panels labeled (a), (b), (c). Panel (a) "MSB Truncation (k ≥ K−M)": number line showing x^(k) > 0 maps to exp ≈ 0, replaced by indicator function 1{x=0}. Panel (b) "LSB Truncation (k < L)": number line showing small x^(k) maps to exp ≈ 1, treated as constant. Panel (c) "Chained Lookup for LayerNorm": two boxes in sequence labeled "tlookup₁: downscale" → "tlookup₂: 1/√(·)", connected by arrow. Black line art, white background, serif math notation. |

### 13. `zkllm-milestone.png`（可选）

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ZkLLMMilestone.tsx` |
| **表达内容** | zkLLM 的关键指标可视化（类似 dashboard：13B 参数、713s 证明、160kB 证明大小） |
| **建议** | 可直接用论文 Table 1 的截图替代 |

### 14. `error-analysis.png`（可选）

| 字段 | 内容 |
|------|------|
| **用于 slide** | `ErrorAnalysis.tsx` |
| **表达内容** | ε_attn 误差界与 K, M, L 参数的关系曲线 |
| **建议** | 论文中没有直接对应的图，可跳过或用 Python/matplotlib 画一个简单的曲线 |

### 15. `future-work.png`（可选）

| 字段 | 内容 |
|------|------|
| **用于 slide** | `FutureWork.tsx` |
| **表达内容** | 从当前成果到未来目标的路线图 |
| **建议** | 简单的时间轴或路线图，也可直接不放图 |

---

## 替换操作示例

以 `PerformanceComparison.tsx` 为例，替换 Figure 4 截图：

**第一步**：将截图保存为 `src/assets/slides/figure4-zkllm-vs-zkml.png`

**第二步**：修改 slide 文件

```tsx
// 修改前
import { placeholder } from '../assets/placeholder';
// ...
src={placeholder('论文 Figure 4: ...')}

// 修改后
import figure4 from '../assets/slides/figure4-zkllm-vs-zkml.png';
// ...
src={figure4}
```

**第三步**：删除不再使用的 `placeholder` import（如果该文件中没有其他 placeholder 调用）。

---

## 优先级排序

| 优先级 | 文件名 | 类型 | 理由 |
|--------|--------|------|------|
| ★★★ | `figure4-zkllm-vs-zkml.png` | 论文截图 | 核心实验对比，无替代 |
| ★★★ | `figure1-zkattn-overview.png` | 论文截图 | zkAttn 核心流程，论文原图最清晰 |
| ★★★ | `figure3-llm-structure.png` | 论文截图 | Transformer 结构参考 |
| ★★☆ | `figure5-zkattn-overhead.png` | 论文截图 | 序列长度影响分析 |
| ★★☆ | `tlookup-intuition.png` | AI 生图 | 核心概念，帮助理解 Lemma 4.1 |
| ★★☆ | `softmax-shift-invariance.png` | AI 生图 | 位移不变性是 zkAttn 的关键步骤 |
| ★★☆ | `lookup-sequential-vs-parallel.png` | AI 生图 | 串行 vs 并行的动机对比 |
| ★☆☆ | `parallel-sumcheck.png` | AI 生图 | 有公式辅助理解，图非必需 |
| ★☆☆ | `relu-split.png` | AI 生图 | 概念简单，文字已足够清晰 |
| ★☆☆ | `gelu-activations.png` | AI 生图 | 可用 matplotlib 快速画 |
| ☆☆☆ | 其余可选图 | 见上文 | 时间充裕再做 |
