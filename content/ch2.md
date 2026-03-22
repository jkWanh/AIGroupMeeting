# Chapter 2: 核心组件：tlookup

---

## 章节页
- type: chapter
- number: CHAPTER 02
- title: 核心组件：tlookup
- subtitle: 突破并行查表的性能瓶颈

---

## 穿插页：非算术运算的痛点
- type: section
- number: "2.1"
- title: 深度学习中的“非线性”拦路虎
- subtitle: The Challenge of Non-Arithmetic Operations
- bullets:
  - [cite_start]ZKP 擅长加法和乘法（如矩阵运算），但 LLM 中充满着 ReLU、GELU 等非线性激活函数 [cite: 38, 242]。
  - [cite_start]传统方案（Lookup Arguments）：必须将所有可能的值做成“查找表”，然后挨个顺序核对（Sequential），这与 GPU 高度并行的架构格格不入 [cite: 39, 226]。
  - [cite_start]我们的目标：设计一种既能“查表”，又能“完全并行计算”的新型零知识证明协议 [cite: 51, 61]。

---

## 内容页：从搜索到代数指纹
- type: content-image-cards
- title: 核心直觉：从“逐个搜索”到“代数指纹”
- subtitle: Rational Function Equivalence
- summary: >
    [cite_start]我们不再去表中“寻找”元素，而是利用有理函数极点的唯一性，将集合的包含关系转化为代数恒等式的校验 [cite: 243, 246]。
- image:
    src: src/assets/slides/tlookup-intuition.png
    alt: Rational function poles as fingerprints
    caption: 极点（Poles）作为数据的代数指纹
- cards:
  - icon: 🧮
    title: 计数器与等式
    summary: 引入计数器 m
    [cite_start]detail: 证明张量 S 包含于表 T 中，等价于证明两边的有理函数求和完全一致，其中 m 记录了元素出现的次数 [cite: 246, 247, 249]。
  - icon: 🎲
    title: 随机抽样的威力
    summary: Schwartz-Zippel Lemma
    [cite_start]detail: 验证者只需随机选取一个点 β 进行验证 [cite: 262][cite_start]。如果 S 中掺杂了假数据，其“代数指纹”会改变，等式成立的概率微乎其微 [cite: 188, 556]。

---

## 内容页：并行化的魔法
- type: content-split
- title: 并行化的魔法：拆解查表过程
- ratio: "0.8fr_1.2fr"
- left:
    - component: SlideImage
      src: src/assets/slides/parallel-sumcheck.png
      alt: Parallel Sumcheck Protocol
      caption: 将复杂的函数校验拆解为向量级并行操作
- right:
    - component: text-block
      content: |
        [cite_start]**公式 (1) 的工程解构**：为了适配底层硬件架构，我们将整体的代数等式拆解为三个可以同时运行的向量操作 [cite: 69, 70]。
    - component: InfoCardGrid
      cards:
        - icon: 🔗
          title: 全局一致性求和
          summary: $A.sum() = m^\top B$
          [cite_start]detail: 确保采样点处的代数值完全吻合，可通过 GPU 的归约算法快速计算 [cite: 70]。
        - icon: ⚡
          title: 元素级合法性校验
          summary: 两次 Hadamard 积
          [cite_start]detail: 检查 A 和 B 是否确实为对应项的倒数。这是点对点的计算，能够唤醒 GPU 的成千上万个核心同时全速运转 [cite: 69, 70]。

---

## 内容页：实战案例解析
- type: content-image-cards
- title: 实战案例：量化 ReLU 的“拆分智慧”
- subtitle: Rescaled ReLU Optimization
- summary: >
    [cite_start]在大模型量化推理中，ReLU 往往伴随着比例缩放（Rescaling）。如果直接建表，内存消耗将是灾难性的 [cite: 275, 283]。
- image:
    src: src/assets/slides/relu-split.png
    alt: Splitting lookup tables for quotient and remainder
    caption: 商与余数的双表验证设计
- cards:
  - icon: 💥
    title: 暴力查表的灾难
    summary: $O(B \cdot \gamma)$ 开销
    [cite_start]detail: 传统的做法是建立一个包含所有输入组合的单一巨大查找表，耗尽内存 [cite: 283]。
  - icon: ✂️
    title: 巧妙的分解策略
    summary: 降至 $O(B + \gamma)$ 开销
    [cite_start]detail: 将输入分解为“商”和“余数”。只需维护两个极小的查找表，并用 Sumcheck 验证它们的算术拼合关系，极大降低了系统开销 [cite: 280, 281, 282, 283]。