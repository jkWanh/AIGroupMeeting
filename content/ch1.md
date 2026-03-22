# Chapter 1: 引言与背景

---

## 章节页
- type: chapter
- number: CHAPTER 01
- title: 引言与背景
- subtitle: Background & Motivation

---

## 穿插页：核心困境
- type: section
- number: "1.1"
- title: 核心困境：合规审查 vs 知识产权
- subtitle: The Dilemma in LLM Auditing
- bullets:
  - 监管与执法需求：亟需验证 AI 输出的真实性（排除篡改、伪造的嫌疑）。
  - AI 公司的底线：大语言模型（LLM）的参数权重是核心商业机密，坚决拒绝公开。
  - 破局思路：引入“零知识证明（ZKP）”，在不泄露参数的前提下自证清白。

---

## 内容页：现有方案的局限性
- type: content-image-cards
- title: 现有 ZKP 方案的局限性
- subtitle: Limitations of Prior Art
- summary: >
    为什么不能直接把现成的零知识证明套用在大模型上？因为 LLM 的规模和架构带来了全新的“维度灾难”。
- image:
    src: src/assets/slides/zk-limitations.png
    alt: Limitations of current ZKP
    caption: 通用 ZKP 与深度学习专属 ZKP 的瓶颈
- cards:
  - icon: 🐢
    title: 通用 ZKP 框架效率低下
    summary: 缺乏张量运算优化
    detail: 像 PLONK 等通用框架无法有效利用 GPU 的并行计算能力，面对 LLM 庞大的张量计算时耗时无法接受。
  - icon: 🧩
    title: CNN 专属 ZKP 算子不匹配
    summary: 无法处理 LLM 的特殊架构
    detail: 此前的 zkCNN 等方案无法高效处理 LLM 中海量的非算术运算（如 GELU）以及复杂的多变量注意力机制（Attention）。

---

## 穿插页：zkLLM 登场
- type: section
- number: "1.2"
- title: 破局者：zkLLM
- subtitle: The First ZKP for Large Language Models
- bullets:
  - 业界首个专为大语言模型（LLM）定制的零知识证明架构。
  - 创新一：引入 tlookup，实现零渐进开销、全并行的非算术运算验证。
  - 创新二：引入 zkAttn，巧妙攻克注意力机制的多变量查表与大数值分解难题。

---

## 内容页：核心贡献概览
- type: content-split
- title: zkLLM：兼顾隐私与性能的里程碑
- ratio: "0.8fr_1.2fr"
- left:
    - component: SlideImage
      src: src/assets/slides/zkllm-milestone.png
      alt: zkLLM Performance
      caption: 支持高达 130 亿参数（13B）的大模型验证
- right:
    - component: text-block
      content: |
        **突破性成果**：将零知识证明的应用边界从 10 亿参数（1B）级别一举推升至 **130 亿参数（13B）**。
    - component: InfoCardGrid
      cards:
        - icon: ⚡
          title: 极速证明生成
          summary: < 15 分钟
          detail: 在 13B 模型下，完整推理的证明生成仅需不到 15 分钟。
        - icon: 📦
          title: 超紧凑证明体积
          summary: < 200 kB
          detail: 证明文件极小，验证者（Verifier）仅需 1~3 秒即可完成极速校验。