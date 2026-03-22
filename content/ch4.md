# Chapter 4: 细节优化与性能分析

---

## 章节页
- type: chapter
- number: CHAPTER 04
- title: 细节优化与性能分析
- subtitle: 从理论走向 13B 模型的工程落地

---

## 穿插页：量化与工程的鸿沟
- type: section
- number: "4.1"
- title: 跨越鸿沟：让理论在 GPU 上狂飙
- subtitle: Engineering Optimizations for Scalability
- bullets:
  - 理论上的 zkAttn 虽然美妙，但直接放入有限域（Finite Field）计算依然面临显存爆炸和精度丢失的风险。
  - 核心挑战：如何在极端的零知识证明约束下，既保住模型的困惑度（Perplexity），又把显存控制在单张 A100 显卡（40GB）以内？
  - zkLLM 团队凭借三个关键的量化（Quantization）工程技巧，成功跨越了这道鸿沟。

---

## 内容页：三大工程细节优化
- type: content-image-cards
- title: 让 13B 模型成为可能的三大优化
- subtitle: Three Key Optimizations
- summary: >
    通过舍弃不必要的精度和巧用链式查表，zkLLM 极大压缩了内存需求。
- image:
    src: src/assets/slides/optimization-tricks.png
    alt: Quantization and error bounds optimization
    caption: 动态误差与量化截断策略 
- cards:
  - icon: ✂️
    title: 截断优化 (抓中间放两头)
    summary: 针对 zkAttn 指数分解
    [cite_start]detail: 对于高位段（数值极大导致 exp 趋近于 0）直接用指示函数简化；对于低位段（数值极小导致 exp 趋近于 1）视为常数 1 [cite: 354, 358, 359]。用极小的表覆盖了巨大的动态范围。
  - icon: ⛓️
    title: LayerNorm 的链式查表
    summary: 解决平方根与倒数复合
    [cite_start]detail: 将复杂的复合非算术运算拆解为“可验证的下采样”和“量化复合运算”两个连续的 tlookup 步骤，避免数值溢出 [cite: 396, 397]。
  - icon: 🎯
    title: 动态误差界限
    summary: 宽容的行和校验
    [cite_start]detail: 承认量化带来的舍入误差，验证者不强求 Softmax 行和绝对为 1，而是允许其在严格推导的 $\epsilon_{attn}$ 容忍界限内浮动 [cite: 411, 414, 533]。

---

## 内容页：碾压级的性能表现
- type: content-split
- title: 碾压级的性能：与现有方案对比
- subtitle: Performance Comparison vs. zkML
- ratio: "1fr_1fr"
- left:
    - component: SlideImage
      src: src/assets/slides/performance-comparison.png
      alt: Proving time comparison
      caption: zkLLM vs zkML 的证明时间对比 
- right:
    - component: text-block
      content: |
        [cite_start]**量级飞跃**：在相同的硬件条件下，过去的 SOTA（如 zkML）在处理 1.5B 级别的模型时就会遭遇内存溢出（OOM）[cite: 638, 639]。
    - component: InfoCardGrid
      cards:
        - icon: 🚀
          title: 规模与速度的双重突破
          summary: 10 倍规模，50 倍提速
          [cite_start]detail: zkLLM 将验证模型的参数上限提升了 10 倍，同时在可比规模下实现了约 50 倍的证明速度提升 [cite: 640]。

---

## 内容页：13B 模型的极限数据
- type: content-image-cards
- title: 核心指标：13B 模型的落地数据
- subtitle: Benchmark on OPT & LLaMa-2 13B
- summary: >
    我们来看看在真实运行 LLaMa-2-13B 和 OPT-13B 时，zkLLM 交出的答卷（基于 Table 1）。
- image:
    src: src/assets/slides/table1-results.png
    alt: Table 1 Benchmark Results
    caption: zkLLM 在不同规模模型下的开销详情
- cards:
  - icon: ⏱️
    title: Prover Time (证明生成)
    summary: < 15 分钟
    [cite_start]detail: 对于高达 130 亿参数的模型，生成整个推理过程的正确性证明只需不到 15 分钟（如 OPT-13B 仅需 713 秒）[cite: 612, 622]。
  - icon: 💾
    title: Proof Size (证明体积)
    summary: 极度紧凑的小于 200 kB
    [cite_start]detail: 生成的证明文件极其小巧，验证者只需 1~4 秒即可确认结果，极大降低了验证端的负担 [cite: 616, 622]。
  - icon: 🎯
    title: 模型精度 (Perplexity)
    summary: 困惑度增加 < 0.1
    [cite_start]detail: 强制的量化离散化并没有带来严重的精度衰减。在 C4 数据集上测试，困惑度的增加微乎其微，完美保全了 LLM 的能力 [cite: 637]。