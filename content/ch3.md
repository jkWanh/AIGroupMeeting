# Chapter 3: 核心组件：zkAttn

---

## 章节页
- type: chapter
- number: CHAPTER 03
- title: 核心组件：zkAttn
- subtitle: 化解注意力机制的多变量维数灾难

---

## 穿插页：Attention 的多变量噩梦
- type: section
- number: "3.1"
- title: 挑战：Softmax 的多变量噩梦
- subtitle: The Multivariate Challenge of Attention
- bullets:
  - [cite_start]注意力机制的核心是 Softmax 函数，它在 LLM 中跨多个层被极其频繁地使用 [cite: 40, 43]。
  - [cite_start]核心痛点：Softmax 是一个“多变量”函数，输出不仅取决于当前输入，还取决于同一行其他所有的输入 [cite: 40]。
  - [cite_start]传统查表的死穴：如果直接应用 tlookup 等查表方案，为了覆盖所有可能的输入输出组合，必须建立一个天文数字级别的查找表，这在现实中是极其不切实际的（Impractical） [cite: 78, 291]。

---

## 内容页：位移不变性
- type: content-split
- title: 破局招式一：位移不变性与“反向验证”
- subtitle: Shift-Invariance & Normalization Check
- ratio: "0.8fr_1.2fr"
- left:
    - component: SlideImage
      src: src/assets/slides/softmax-shift.png
      alt: Shift-invariance of Softmax
      caption: 利用位移不变性消除复杂的除法 
- right:
    - component: text-block
      content: |
        [cite_start]**核心思想**：利用 Softmax 的位移不变性（Shift-invariance），对矩阵 $Z$ 的每一行减去一个特定的常数 $\hat{z}$，迫使分母（指数和）恰好等于 1 [cite: 81]。
    - component: InfoCardGrid
      cards:
        - icon: 🪄
          title: 复杂除法变简单指数
          summary: $Y = \exp(Z')$
          [cite_start]detail: 一旦分母变为 1，原本复杂的 Softmax 就退化成了极其简单的逐元素指数运算 [cite: 82]。
        - icon: 🕵️
          title: 绝妙的反向检查
          summary: 规避非算术计算
          [cite_start]detail: 计算 $\hat{z}$ 是高度非算术的，难以直接验证 [cite: 82, 309][cite_start]。验证者选择不直接验证 $\hat{z}$，而是引入一个额外的检查：只验证最终输出矩阵 Y 的每一行求和是否等于 1 [cite: 88]。

---

## 内容页：指数同态与位分解
- type: content-image-cards
- title: 破局招式二：指数同态与“化整为零”
- subtitle: Bit-Decomposition & Homomorphism
- summary: >
    即便变成了逐元素指数运算，输入的数值范围依然极大。我们利用指数函数的同态性质，将大数字的查表任务拆解为多个极小数字的查表组合。
- image:
    src: src/assets/slides/exp-homomorphism.png
    alt: Exponential Homomorphism and Bit-Decomposition
    caption: 将天文数字的查找表压缩为 K 个小表 
- cards:
  - icon: ✂️
    title: 输入矩阵位分解
    summary: $Z' = -\sum b^k Z^{(k)}$
    [cite_start]detail: 将调整后的矩阵 Z' 转化为负的 K 位 b 进制数，即切分成多个极小的数值段 [cite: 83]。
  - icon: 🧩
    title: 查表任务乘法化
    summary: $\exp(A+B) = \exp(A)\exp(B)$
    [cite_start]detail: 利用指数的同态性，原本的输出变成了 $Y=\prod_{k=0}^{K-1}\exp(-b^k Z^{(k)})$ [cite: 84, 85][cite_start]。只需为乘积中的每一项分配一个极小的 tlookup 表即可处理 [cite: 87]。

---

## 内容页：zkAttn 全流程总结
- type: content-center
- title: zkAttn：完美闭环的证明管线
- subtitle: The Complete zkAttn Pipeline
- children:
    - component: text-block
      content: |
        1. [cite_start]**Sumcheck 验证乘法**：首先使用专门为矩阵乘法设计的 Sumcheck 协议验证 $Z = QK^\top$ [cite: 80]。
        2. [cite_start]**反向求和验证**：通过验证输出 Y 按行求和等于 1，间接保障 $\hat{z}$ 调整的正确性 [cite: 88]。
        3. [cite_start]**小表乘积验证**：用上一章的 tlookup 并行验证切分后的每一小段指数运算 [cite: 87]。
        4. [cite_start]**最终投影验证**：再次使用可验证的矩阵乘法处理 Softmax 输出 Y 与 Value 矩阵 V 的相乘 [cite: 89]。
    - component: SlideImage
      src: src/assets/slides/zkattn-pipeline.png
      alt: zkAttn Pipeline
      [cite_start]caption: 兼顾运行时间、内存使用与准确性的创新架构 [cite: 17]