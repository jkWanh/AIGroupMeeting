# 演示文稿总体大纲

> 本文件定义演示文稿的**整体结构**：元信息、章节顺序、以及全局页面（标题、目录、致谢）。
> 各章节的详细页面在对应的 `ch*.md` 文件中描述。

## 元信息

```yaml
topic: "面向 Transformer 时代的高性能零知识证明架构"
presenter: "王景宽"
date: "2026年1月"
reference: >
  Qu, Wenjie, et al. "zkGPT: An Efficient Non-interactive
  Zero-knowledge Proof Framework for LLM Inference."
  USENIX Security 2025.
```

## 章节结构

| 章节文件 | 章节标题 | 说明 |
|---------|----------|------|
| (opening) | 标题 + 目录 | 定义在本文件下方 |
| ch1.md | ZKML 的演进与时代局限 | 从 CNN 到 Transformer 的范式转移 |
| ch2.md | ZK4LLM 的原语、工作流与挑战 | 承诺、约束与零知识保障机制 |
| ch3.md | zkGPT 核心技术 | 线性 & 非线性极致协同优化 |
| ch4.md | 性能验证与未来愿景 | 性能、内存与流水线展望 |
| (closing) | 致谢 | 定义在本文件下方 |

---

## 标题页

- type: title
- title: 面向 Transformer 时代的高性能零知识证明架构
- subtitle: High-Performance ZK-Proof Architecture for the Transformer Era
- presenter: 王景宽
- date: 2026年1月
- references: >
    Qu, Wenjie, et al. "zkGPT: ..." USENIX Security 2025.

---

## 目录页

- type: agenda
- items:
  - title: "1. ZKML 的演进与时代局限"
    description: 从 CNN 到 Transformer 的范式转移
  - title: "2. ZK4LLM 的原语、工作流与挑战"
    description: 承诺、约束与零知识保障机制
  - title: "3. zkGPT 核心技术"
    description: 线性 & 非线性极致协同优化
  - title: "4. 性能验证与未来愿景"
    description: 性能、内存与流水线展望

---

## 致谢页

- type: thanks
- title: 谢谢
- date: 2026年1月
