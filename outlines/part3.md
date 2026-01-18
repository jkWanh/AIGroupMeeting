## 第三阶段：zkGPT 核心技术——线性与非线性的极致优化

## 第一页

zkGPT —— 迈向实时大模型零知识验证

> 
> **摘要句**：**zkGPT** 是一套专为 LLM 推理设计的高性能非交互式零知识证明框架 。该系统通过 **Bookkeeping 矩阵优化**、**约束融合（Constraint Fusion）** 与 **电路压缩（Circuit Squeeze）** 等创新技术，成功将 GPT-2 的完整推理证明时间从小时级压缩至 **25 秒** 以内，实现了计算开销数量级的降低 。
> 
> 

---

### 🎨 页面布局大纲：zkGPT 技术全景

本页采用“全景流程图 + 核心名片组”的复合结构，旨在第一时间建立 zkGPT 的高性能技术形象。

#### **1. 顶部：zkGPT 全景工作流 (Workflow Panorama)**

* **展示内容**：横向铺开的端到端流程。
放插图src/assets/slides/zkgpt-framework.png

#### **2. 中部：背景与地位 (Wide Flat Card - 1x1)**

* **卡片样式**：横版扁平卡片，使用深色半透明背景突出核心指标。
* **标题**：**zkGPT：LLM 零知识证明的性能重大突破**（大字号加黑加粗）
* **内容点**：
* 
**发表背景**：发表于Usenix Security 2025。

* 
**核心成就**：在32线程CPU服务器上， **25 秒** 内完成 GPT-2 全推理证明的框架，比现有最先进方案快数个数量级 。


#### **3. 底部：三大技术支柱 (Optimization Pillars - 1x3)**

* **布局**：三张纵向卡片齐头并进，采用彩色描边区分功能领域。
* **卡片 A：高效矩阵协议 (Bookkeeping)** 🧮
* 
**关键点**：针对线性层，采用专用协议与 **Bookkeeping 账本式优化算法**，大幅削减矩阵乘法的证明计算量 。


* **卡片 B：约束融合 (Constraint Fusion)** 🔗
* 
**关键点**：针对非线性层，通过融合多个算子约束，显著降低非线性层（如 Softmax/GELU）的证明冗余开销 。


* **卡片 C：电路压缩 (Circuit Squeeze)** 🗜️
* 
**关键点**：通过空间换时间的电路重构，极大提升了证明生成的并行度，使大规模推理的生成速度获得物理级加速 。


---

## 穿插页1

标题：3.1 高效矩阵乘法证明

Bullet Points:

- Thaler 矩阵乘法证明与 Bookkeeping 算法优化

## 第二页 

Thaler 矩阵乘法协议与和检验 (Sumcheck)

> 
> **摘要句**：Thaler 协议是 zkGPT 处理线性层的核心基础 。它通过**和检验协议 (Sumcheck Protocol)** 将矩阵乘积  的验证目标，规约至对输入矩阵  和  多线性扩展值的验证，从而实现计算复杂度的有效降低 。
> 
> 

---

### 🎨 页面布局大纲

本页专注于数学表达与逻辑规约流程，文字极简，核心由公式和示意图驱动。

#### **1. 顶部：问题定义与维度对齐**

* 
**输入矩阵**：$A \in \mathbb{F}^{n \times m}$, $B \in \mathbb{F}^{m \times k}$ 。


* 
**输出矩阵**：$C = A \times B \in \mathbb{F}^{n \times k}$ 。


* 
**关键处理**：所有维度均填充（Padding）至 **2 的整数次幂** 以适配和检验协议要求 。



#### **2. 中部核心：逻辑规约示意图 (Reduction Diagram)**

* **视觉流程**：
* 验证者选取随机点 $z = r \| r'$，其中 $r \in \mathbb{F}^{\lceil\log n\rceil}, r' \in \mathbb{F}^{\lceil\log k\rceil}$ 。


* **核心公式居中展示**：


$$\tilde{C}(r \| r') = \sum_{c \in \{0,1\}^{\lceil \log m \rceil}} \tilde{A}(r \| c) \cdot \tilde{B}(c \| r')$$

* 
**说明**：通过 Sumcheck 协议，证明目标从证明 $C$  的正确性转化为在所有 $c \in \{0,1\}^{\lceil \log m \rceil}$  上校验 $\tilde{A}$ 和 $\tilde{B}$ 的值 。





#### **3. 底部：传统簿记表 (Bookkeeping) 计算开销**

* 
**背景**：针对所有$$c \in\{0,1\}^{\lceil\log m\rceil}$$，证明者需预先计算 $\tilde{A}(r \| \cdot)$  与 $\tilde{B}(\cdot \| r')$ 以执行协议 。


* 
**传统方法（记忆法 / Memorization Method）** ：
* **核心公式居中展示**：$$\tilde{A}(r_{1}, \cdots, r_{i}, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c) = (1 -r_i) \tilde{A}(r_1,\cdots ,r_{i-1},0,b_{i+1},\cdots, b_{\lceil \log n\rceil}\| c)$$ $$+r_i \tilde{A}(r_{1}, \cdots, r_{i-1}, 1, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c)$$

* 
**单次计算开销**：$\approx 2^{\lceil \log n \rceil + 1}$ 次乘法 + $2^{\lceil \log n \rceil}$ 次加法 。


* **总体计算开销 ()**：
* 
**有限域乘法**：$2^{\lceil \log n \rceil + \lceil \log m \rceil + 1}$ 次 。


* 
**有限域加法**：$2^{\lceil \log n \rceil + \lceil \log m \rceil}$ 次 。


* 
**结论**：传统方法的复杂度随矩阵规模呈线性增长，是大模型证明中的主要性能瓶颈 。


## 第三页

优化一 —— 基于分组的高效 Bookkeeping 算法

> **摘要句**：zkGPT 针对传统簿记表计算开销巨大的问题，利用等价检验函数 $\tilde{eq}$  的**可分解性**，提出了一种基于分组的“分治”优化算法。通过将 $O(N)$ 的全量计算拆解为双层点积，实现了计算效率的数量级提升。

---

### 🎨 页面布局大纲

本页重点展示从原始 MLE 定义到 zkGPT 分组优化公式的演进，配合分步逻辑图说明。

#### **1. 核心数学转换 (Mathematics)**

* **多线性扩展 (MLE) 定义**：
$$\tilde{A}(r \| c)=\sum_{b \in\{0,1\}^{\lceil\log n\rceil}} \tilde{eq}(r, b) \cdot \tilde{A}(b \| c)$$

* *$\tilde{eq}$* 函数的分解性质**（令 $r=x\|y$，$b=L\|R$）：
$$\tilde{eq}(r, b)=\tilde{eq}(x, L) \cdot \tilde{eq}(y, R)$$

* **zkGPT 优化公式 (Equation 4)**：
$$\tilde{A}(r \| c)=\sum_{L \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(x, L) \cdot\left(\sum_{R \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(y, R) \cdot \tilde{A}(L\| R\| c)\right)$$


#### **2. 分组计算逻辑流图 (Logical Flow)**

* **Step 1：组内点积** —— 在各分组 $L$ 内，计算 $\tilde{eq}(y, \cdot)$ 与数据块的点积。
* **Step 2：向量整合** —— 将各组结果汇总为中间向量。
* **Step 3：组间点积** —— 将中间向量与 $\tilde{eq}(x, \cdot)$ 执行最终点积，得到 $\tilde{A}(r \| c)$。

#### **3. 算法优势 (Efficiency Gains)**

* **预计算优化**：$\tilde{eq}(x, \cdot)$ 与 $\tilde{eq}(y, \cdot)$ 的复杂度降至 $O(2^{\frac{\lceil\log n\rceil}{2}})$。
* 
**性能提升**：将高阶复杂度运算转化为低阶分组并行运算，大幅削减了有限域乘法与加法的总数 。

### 🖼️ 插图建议
src/assets/slides/split-block.png


## 第四页

基于稀疏性的计算跳过策略

> 
> **摘要句**：**稀疏性利用**是 zkGPT 分组优化方案的二次加速引擎。通过识别并跳过和检验协议（Sumcheck）填充产生的零元素，系统实现了计算开销与有效数据量的直接挂钩，而非填充后的矩阵规模，从而大幅降低了有限域运算量 。
> 
> 

---

### 🎨 React Slide 页面布局规划

#### **1. 顶部视觉中心：稀疏性计算示意图 (Top Illustration)**

* **展示内容**：src/assets/slides/sparsity.png。
* **视觉逻辑**：展示矩阵 $A$ 在填充后的物理布局，以及证明者如何利用分组特性“绕过”无效区域。

#### **2. 核心逻辑卡片 (1x3 布局)**

* **填充冗余的物理来源** 🧱
* **标题**：**Sumcheck 的 2 幂次要求**
* 
**内容**：为了适配和检验协议，原始维度（如 $4096$）之外的区域必须填充至最近的$2^k$ 。这在矩阵 $A$ 的右侧和下方形成了巨大的“零元素区” 。




* **精细化点积跳过** ⚡
* **标题**：**“按需计算”的点积逻辑**
* 
**内容**：在执行式 (4) 的内层点积时，矩阵 $A$ 的元素直接作为系数参与运算。由于 $0 \times \text{any} = 0$，证明者通过索引直接跳过填充区域，仅对有效数据块执行有限域乘法 。




* **计算复杂度的实质降级** 📈
* **标题**：**回归原始模型规模**
* 
**内容**：这一策略使得 Bookkeeping 的实际开销不再受限于填充后的 $2^{\lceil \log n \rceil}$，而是与模型原本的 $n \times m$ 成比例，显著减少了无效的加法和乘法负担 。



## 第五页

基于预计算的有限域乘法优化策略

> 
> **摘要句**：利用模型参数的**低位量化特性**，zkGPT 将高开销的有限域乘法转化为极低开销的**加法预计算与查表**。通过预先构建乘积取值表，系统将 Bookkeeping 过程中数以亿计的乘法运算降级为简单的加法与索引提取，实现了计算强度的进一步压制 。
> 
> 

---

### 🎨 React Slide 页面布局规划

#### **1. 顶部视觉中心：乘法向加法的范式转换示意图 (Top Illustration)**

* **展示内容** 插图src/assets/slides/ledder.png
* **视觉逻辑**：展示一个量化数值（如5）与 $\tilde{eq}$  的乘法如何被拆解为 $\tilde{eq}$  的连续累加过程，并存储在查找表中供后续直接调用。

#### **2. 核心逻辑卡片 (1x3 布局)**

* **量化数值的取值空间压缩** 📉
* **标题**：**低比特量化特性  ($2^Q \ll |\mathbb{F}|$)**
* 
**内容**：LLM 权重通常经过量化处理，矩阵 $A$ 的元素取值严格限定在 $[0, 2^Q]$  范围内（如$Q=8$ ） 。相对于海量的有限域空间，其实际乘积结果的种类极其有限。




* **加法累加替代昂贵乘法** ➕
* **标题**：**乘积结果的线性推导**
* 
**内容**：所有可能的乘积结果 $A_{i,j} \cdot \tilde{eq}$  均为 $\tilde{eq}$ 的 $\{0, 1, \dots, 2^Q\}$ 倍 。仅需对 $\tilde{eq}$  执行少量的有限域加法（循环累加），即可预先推导出当前分组内所有可能的乘积值。




* **“查找即计算”的高速索引** 🔍
* **标题**：** $O(N)$乘法降级为 $O(N)$ 查表**
* **内容**：在实际计算内层点积时，证明者不再执行真实的乘法指令，而是直接以量化权重作为索引，从预计算表中提取结果。这种策略将计算重心从 CPU 密集型计算转移到了内存友好的查找操作。



---

### 🖼️ 插图建议



## 穿插页2

标题：3.2 约束融合

Bullet Points:

- 为什么是Lasso，以及约束融合的契机

## 第六页
约束融合的起点 —— 为何选择查表协议？

> **摘要句**：非线性算子（如 GELU、Softmax）的处理是 ZKML 的核心难题。通过对现有方案的复盘，我们发现无论是**二进制分解**、**布尔仿真**还是**数值迭代**，在面对 LLM 的超大规模激活值时都会在电路规模、通信带宽或计算复杂度上触碰物理天花板。zkGPT 最终选择查表协议（Lookup），正是为了通过“空间换时间”实现真正的线性复杂度验证。

---

### 🎨 React Slide 页面布局规划 (对比分析风)

#### **1. 页面页眉 (Header)**

* **标题**：**非线性算子证明路径对比：从仿真到查表**
* **子标题**：The Road to Efficient Non-linear Layers: Why Lookup Protocols?

#### **2. 核心技术对比 (2*2 方格布局)**

* **卡片 1：二进制分解与算术仿真** 🧩
* 
**文献**：**zkCNN (CCS 2021)** 


* **方法**：通过位分解将算术域元素拆解为位，模拟逻辑门处理 ReLU。
* 
**致命缺陷 (电路规模爆炸)**：每个数值需  次约束（如 16/32 位），导致门数量线性倍增。在 LLM 亿级激活值场景下，证明生成速度极慢 。




* **卡片 2：混合域转换与布尔模拟** 🔄
* 
**文献**：**Mystique (USENIX Security 2021)** 


* 
**方法**：基于 VOLE 协议实现算术与布尔电路转换，模拟浮点运算 。


* 
**致命缺陷 (通信带宽瓶颈)**：模拟浮点逻辑门数量巨大，且底层 MPC 风格协议对网络带宽极度敏感，大规模参数承诺产生的通讯量成为实际瓶颈 。




* **卡片 3：数值迭代与函数近似** 📉
* **文献**：**Floating-Point SNARKs (S&P 2024)**
* **方法**：通过泰勒级数或牛顿迭代法在电路内模拟高精度浮点运算。
* **致命缺陷 (深度与精度惩罚)**：迭代需大量连续乘法，剧增电路乘法深度。LLM 所需的高精度会导致迭代次数和证明延迟成倍增长，难以平衡精度与截断误差。


* **卡片 4：排序与迭代逼近优化** 📑
* 
**文献**：**Scalable ZK (USENIX Security 2024)** 


* 
**方法**：结合基于排序（Sorting）的证明与迭代，优化 Sigmoid 等函数 。


* 
**致命缺陷 (非线性复杂度挑战)**：排序操作复杂度通常为 $O(m \log m)$ 。相比 zkGPT 采用的 **Lasso** 协议（ $O(m)$ 线性开销），在每秒数百万次非线性调用面前，其增长开销依然过于沉重 。

### 🖼️ 插图建议

src/assets/slides/lookupvsother.png

### 引用

Tianyi Liu, Xiang Xie, and Yupeng Zhang. Zkcnn: Zero knowledge proofs for convolutional neural network pre- dictions and accuracy. In Proceedings of the 2021 ACM SIGSAC Conference on Computer and Communications Security, pages 2968–2985, 2021.

Chenkai Weng, Kang Yang, Xiang Xie, Jonathan Katz, and Xiao Wang. Mystique: Efficient conversions for {Zero-Knowledge} proofs with applications to ma- chine learning. In 30th USENIX Security Symposium (USENIX Security 21), pages 501–518, 2021. 

Jens Ernstberger, Chengru Zhang, Luca Ciprian, Philipp Jovanovic, and Sebastian Steinhorst. Zero-knowledge location privacy via accurate floating point snarks. arXiv preprint arXiv:2404.14983, 2024.

Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng, Yuan Zhang, Haomiao Yang, and Tianwei Zhang. Scal- able zero-knowledge proofs for non-linear functions in machine learning. In 33rd USENIX Security Symposium (USENIX Security 24), pages 3819–3836, 2024. 


## 第七页

Lasso 与传统查表协议的对峙 —— 虚拟表的胜利

> **摘要句**：虽然传统查表协议在小规模数据上表现优异，但在面对 LLM 推理产生的海量非线性激活值与超大查找空间时，纷纷在**承诺开销**与**计算复杂度**上遭遇瓶颈。**Lasso 协议**通过创新的“虚拟表”技术与 Spark 分解，彻底终结了“必须承诺整张表”的旧范式。

---

### 🎨 React Slide 页面布局规划 (横向对比风)

#### **1. 页面页眉 (Header)**

* **标题**：**Lasso 与传统查找协议：性能天花板的突破**
* **子标题**：Virtual Tables vs. Physical Commitments: Breaking the  Barrier

#### **2. 核心技术对比 (2*2 方格布局)**

* **卡片 1：基于排序的多项式约束** 📏
* 
**文献**：**plookup (2020)** 


* 
**摘要**：利用多项式约束与排序（Sorting）策略验证见证人元素属于预定义查找表 。


* 
**缺陷 (复杂度魔咒)**：要求对整个表格 $n$  进行承诺，计算复杂度为 $O(n+m) \log(n+m)$ 。当 $n$ 极大时，数亿次 MSM 运算将耗尽内存，排序开销在海量数据下无法承受 。




* **卡片 2：预处理辅助的次线性查找** ⚡
* 
**文献**：**Caulk (CCS 2022)** 


* 
**摘要**：通过 KZG 承诺实现验证时间与表大小无关，证明时间与查找次数  呈次线性关系 。


* 
**缺陷 (存储与设置墙)**：仍需与表大小 $n$ 成正比的设置（Setup）与存储 。对于 $2^{64}$ 级别的超大表，其 SRS 体积巨大到无法存储，证明者仍需处理海量预计算数据 。




* **卡片 3：KZG 驱动的最优证明者** 💎
* 
**文献**：**Baloo (CiC 2022)** 


* 
**摘要**：优化 Caulk 协议，通过改进多项式表示实现几乎最优的证明者时间与更小证明尺寸 。


* 
**缺陷 (承诺依赖性)**：延续“必须先承诺整张表”范式，要求持有对完整表的 KZG 承诺 。在  极大时，计算原始承诺本身即为不可逾越的障碍，不支持“虚拟表”概念 。




* **卡片 4：模块化和检验扩展** 🔢
* 
**文献**：**Modular sum-check (CCS 2023)** 


* 
**摘要**：将 Sum-check 协议推广至模块化算术，优化神经网络层与图像处理算子的证明效率 。


* 
**缺陷 (解耦缺失)**：侧重于特定代数结构效率，未解决查找表解耦问题 。若不结合 Lasso 的 Spark 技术，传统 Sum-check 在大表上的复杂度依然维持在 $O(n)$ 。


### 🖼️ 插图建议

插图应生动展示“实体表承诺”带来的重负与 Lasso “虚拟表”带来的轻量化。
src/assets/slides/virtualTable.png


## 第八页

* **标题**：**LLM 各层的约束条件**
* **子标题**：Constraint in LLM

布局：2*2 4张卡片，鼠标未悬浮展示插图和标题，鼠标悬浮弹窗展示原计算&约束的公式（katex）
卡片1: 
插图：src/assets/slides/matrixMul.png
矩阵乘法（Matrix Multiplication） 对于矩阵a和权重矩阵W，矩阵乘法层的计算结果为$$b=a \cdot W$$。为避免数值溢出，需对结果矩阵b进行重新缩放。其约束条件为$$q_{b}=round\left(\frac{S_{a} \cdot S_{W}}{S_{b}} \cdot a \cdot W\right)$$（修正后公式：补充矩阵乘法项间的乘号，确保语法完整）。

卡片2:

注意力机制（Attention）
插图：src/assets/slides/attn.png
注意力层以每个注意力头输出的h组矩阵三元组$$(Q_{i}, K_{i}, V_{i})$$作为输入，计算过程如下：
$$P=\underset{i=1, \cdots, h}{Concat}(Softmax(\frac{Q_{i} \cdot K_{i}}{\sqrt{d}}) V_{i})$$
在执行拼接（Concat）操作前，各注意力头的计算过程相互独立。为简化表述，下文仅给出单个注意力头的约束条件，且省略各变量的注意力头下标。具体约束条件如下: $$q_{C}=round\left(\frac{S_{Q} \cdot S_{K}}{S_{C}} q_{Q} \cdot q_{K}\right)$$ $$q_{E}=round\left(\frac{S_{C}}{S_{E} \sqrt{d}} \cdot q_{C}\right)$$; $$q_{E_{max , i}}=max \{q_{E_{i j}}\};\space for\space i=1, \cdots s$$ $$q_{e_{i j}}=exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\space i=1, \cdots s, j=1, \cdots, i$$ $$q_{s_{i j}}=round\left(\frac{q_{e_{i j}}}{S_{s} \sum_{j=1}^{i} q_{e_{i j}}}\right), for \space i=1, \cdots s, j=1, \cdots, i$$
 $$q_{P}=round\left(\frac{S_{S} \cdot S_{V}}{S_{P}} q_{S} \cdot q_{V}\right)  $$ $$(1)$$
其中，$$S_{Q}$$ , $$S_{K}$$ , $$S_{V}$$ , $$S_{C}$$ $$S_{E}$$ , $$S_{S}$$ , $$S_{P}$$  分别为量化变量$$q_{Q}$$ . $$q_K$$ . $$q_V$$ , $$q_C$$ , $$q_E$$ , $$q_S$$和$$q_{P}$$对应的缩放因子。

卡片3:

插图：src/assets/slides/gelu.png
高斯误差线性单元（GeLU） 高斯误差线性单元的计算式为 $$G=g \cdot \Phi(g)$$。在零知识证明（ZKP）中直接对该函数进行证明极具挑战性。目前已有多种近似方案被提出，但这些方案对零知识证明的适配性仍不足。为此，我们设计了一种更优的近似表达式：
$$G=\frac{g+|g|}{2}-\mathbb{1}_{|g|>=th} \cdot g \cdot(a \cdot|g|^{2}+b \cdot|g|+c)$$
关于该近似方案的设计细节与性能对比，详见附录C。对应的约束条件如下：
$$\begin{aligned} s & =\mathbb{1}_{\left|q_{g}\right| \geq q_{th }} \\ q_{p} & =round\left(\frac{a S_{g}^{2} q_{g}^{2}+b S_{g}\left|q_{g}\right|+c}{S_{p}}\right) \\ q_{D} & =round\left(S_{p} \cdot q_{g} \cdot q_{p}\right) \\ q_{G} & =\frac{q_{g}+Q_{g}}{2}-s \cdot q_{D} \end{aligned}$$
其中$$Q_{g}=|q_{g}|$$ , $$q_{th}$$, $$q_{G}$$  与$$q_{g}$$ 共用缩放因子$$S_{g}$$，且$$q_{th}= round (th / S_{g})$$

卡片4:

插图：src/assets/slides/layerNorm.png
归一化层（Normalization） 对于矩阵x，归一化层的计算式为$$y_{i j}=\gamma_{j} \cdot \frac{x_{i j}-\mu_{i}}{\sigma_{i}}+\beta_{j}$$

其中$$\mu_{i}$$ , $$\sigma_{i}$$ 分别为矩阵x第i行的均值与方差；$$\gamma$$. $$\beta$$是用于实现仿射变换的参数向量。对应的约束条件如下：

$$\begin{aligned} q_{\mu_{i}} & =round\left(\sum_{j=1}^{d} q_{x_{i j}} / d\right) \\ q_{t_{i}} & =round\left(\sum_{j=1}^{d}\left(q_{x_{i j}}-q_{\mu_{i}}\right)^{2} / d\right) \\ q_{\sigma_{i}} & =round\left(\sqrt{q_{t_{i}}}\right) \\ q_{s_{i}} & =round\left(\frac{q_{x_{i j}}-q_{\mu_{i}}}{S_{s} \cdot q_{\sigma_{i}}}\right) \\ q_{y_{i j}} & =round\left(\frac{S_{s} S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot q_{s_{i}}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned}$$
式中，$$\mu$$ $$\sigma$$ 与量化变量$$q_{x}$$共用缩放因子$$S_{x}$$；$$\beta$$与$$\gamma$$共用缩放因子$$S_{\gamma}$$。


## 第九页

> 
> **摘要句**：为了精准评估约束合并（Constraint Fusion）的性能收益，zkGPT 将 LLM 中的计算逻辑根据其数学算子特性划分为四类。从基础算术到复杂的幂运算，这种分类为后续针对性地消除中间变量承诺、降低证明开销提供了清晰的“路线图”。 
> 
> 

---

### 🎨 React Slide 页面布局规划
布局：图片一行，下面2*2放4张卡，卡片弹窗显示完整内容，所有公式用katex显示
#### **1. 页面页眉 (Header)**

* **标题**：**约束建模：LLM 算子的四类特征分类**
* **子标题**：Constraint Classification for Optimized Fusion

#### **2. 核心技术卡片 (2x2 方格布局)**

* **Ⅰ 类：基础算术约束** ➕
* **定义**：仅包含加法（$q_y = q_{x_1} + q_{x_2}$）与乘法（$q_y = q_{x_1} \cdot q_{x_2}$）。
* 
**应用**：遍布 LLM 的所有网络层，是构成复杂逻辑的基础。 




* **Ⅱ 类：混合除法约束** ➗
* **定义**：包含除法、取整（Round）与算术运算。
* **典型式**：$q_y = \text{round}(\frac{S_{x_1} S_{x_2}}{S_y} q_{x_1} q_{x_2})$
* 
**应用**：同样适用于所有网络层，处理量化后的尺度缩放。 




* **Ⅲ 类：根号规约约束** $\sqrt{}$
* **定义**：平方根、除法与算术运算的混合。
* **简化式**：，其中 $y = \text{round}(\sqrt{t})$ 为前两类约束的输出。
* 
**应用**：专用于 **归一化 (Normalization)** 操作。 




* **Ⅳ 类：幂运算约束** $\exp$
* **定义**：包含高开销的幂运算。
* 
**应用**：由 **注意力层 (Attention Layer)** 中的 **Softmax** 函数核心采用。 


### 🖼️ 插图建议

该图应直观展示四类约束的数学逻辑与它们在 LLM 架构中的典型位置。
src/assets/slides/4-types.png

## 第十页

* **标题**：**约束融合规则**
* **子标题**：Constraint merging rules
布局：图片在上，6张卡片按照2*3排列，弹窗显示完整内容，控制大小刚好填满页面，所有公式用katex
插图：src/assets/slides/mergeRules.png

卡片1:
Ⅱ 类约束的自合并属于收益型合并。对 Ⅱ 类约束执行合并操作，不仅能减少待证明的范围约束关系数量，还不会给算术电路带来额外开销。

卡片2:
Ⅱ 类约束与 Ⅲ 类约束的合并属于收益型合并。举例说明：假设第一个约束为 $$q_{y}=\text{round}\left(\frac{C_{x_{1} x_{2}}}{C_{y}} q_{x_{1}} q_{x_{2}}\right)$$，其中 $$C_{x_{1} x_{2}}$$ 与 $$C_{y}$$ 均为整数；第二个约束为 $$q_{z}=\text{round}(\sqrt{q_{y}})$$。合并后，取整约束可转化为如下单一范围约束关系：$$(2 q_{z}-1)^{2} C_{y} \le 4 C_{x_{1} x_{2}} q_{x_{1}} q_{x_{2}} \le (2 q_{z}+1)^{2} C_{y}$$。尽管合并操作会因算术电路中引入平方运算而产生少量额外开销，但相较于节省的取整约束证明成本，这部分开销几乎可以忽略不计。

卡片3:
Ⅲ 类约束与 Ⅱ 类约束或 Ⅲ 类约束的合并均属于收益型合并。以如下场景为例：设第一个约束为 $$q_{y}=\text{round}(\sqrt{q_{x}})$$，第二个约束为 $$q_{z}=\text{round}\left(\frac{C_{yy'}}{C_{z} q_{y}} q_{y'}\right)$$，其中 $$C_{yy'}$$ 与 $$C_{z}$$ 均为整数，且满足近似关系 $$\frac{C_{yy'}}{C_{z}} \approx \frac{S_{y} S_{y'}}{S_{z}}$$。合并后，取整约束可转化为如下范围约束关系：
$$(2 q_{z}-1)^{2} C_{z}^{2} q_{x} \le 4 C_{yy'}^{2} q_{y'}^{2} \le (2 q_{z}+1)^{2} C_{z}^{2} q_{x}$$
尽管合并操作会因引入平方运算而产生算术开销，但相较于节省的取整约束证明成本，这部分开销仍然微乎其微。与 Ⅲ 类约束和 Ⅱ 类约束的合并情况类似，Ⅲ 类约束之间的自合并同样属于收益型合并。

卡片4:
Ⅰ 类约束与其他类型约束（Ⅳ 类除外）的合并，以及其他类型约束（Ⅳ 类除外）与 Ⅰ 类约束的合并，均属于潜在收益型合并。显而易见，由于 Ⅰ 类约束仅包含算术运算，因此将其与其他类型约束合并时，既不会引入额外的逻辑门，也不会改变原有的取整约束。尽管这类合并操作无法直接减少取整约束的数量，但能够为后续与相邻约束的进一步合并创造条件，进而有望降低整体的计算复杂度与开销。

卡片5:
与 Ⅳ 类约束的合并操作，以及 Ⅳ 类约束与其他类型约束的合并操作，均属于非收益型合并。对于第一种情况（其他约束与 Ⅳ 类约束合并），由于查找表的查询参数必须为整数，因此这类场景下的取整操作无法被消除。对于第二种情况（Ⅳ 类约束与其他约束合并），该操作会导致不同 LLM 网络层无法复用同一幂运算表，进而需要为多个额外的运算表产生高昂的承诺开销，最终造成整体性能的下降。

卡片6:
顺序合并策略 给定一组约束，只要相邻约束的合并属于收益型（P）或潜在收益型（PB），我们就对其执行顺序合并操作。该合并过程会反复进行，直至不存在可继续合并的收益型约束为止。无论采用何种合并顺序，最终得到的约束集合始终保持一致。



## 第十一页

* **标题**：**融合后各层约束**
* **子标题**：Constraint after merging

布局：2*2 4张卡片，鼠标未悬浮展示插图和标题，鼠标悬浮弹窗展示原计算&约束的公式（katex），和第八页一致
卡片1: 
插图：src/assets/slides/matrixMul.png
矩阵乘法（Matrix Multiplication） （无内容）

卡片2:

注意力机制（Attention）

注意力层优化 将 $$q_C$$ 与 $$q_{E}$$ 合并、$$q_{s_{ij}}$$ 与 $$qP_{ij}$$ 合并后，我们可将注意力层的取整约束数量，从 $$\frac{3}{2} h s(s+1)+s d$$ 有效降至 $$\frac{1}{2} h s(s+1)+s d$$。相较于原始注意力层方案，该优化使所需的取整约束总数减少了近 30%。

  
$$\begin{aligned} q_{E} & =round\left(\frac{S_{Q} \cdot S_{K}}{S_{E} \sqrt{d}} \cdot q_{Q} \cdot q_{K}\right) \\ q_{E_{max , i}} & =max\ q_{E_{i j}}, for\ i=1, \cdots s \\ q_{e_{i j}} & =exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\ i=1, \cdots s, j=1, \cdots, i \\ q_{P_{i j}} & =round\left(\frac{S_{V}\left(q_{e} \cdot q_{V}\right)_{i j}}{S_{P} \sum_{k=1}^{i} q_{e i k}}\right) \end{aligned} \\ (5)$$

卡片3:

插图：src/assets/slides/gelu.png

高斯误差线性单元（GELU）层优化 将 $$q_D$$ 与 $$q_G$$ 合并后，我们可将高斯误差线性单元（GELU）层的取整约束数量，从 $$2sd$$ 有效降至 $$sd$$。相较于原始 GELU 层方案，该优化使所需的取整约束总数减少了近 50%。

$$\begin{aligned} s & =\mathbf{1}_{\left|q_{x}\right| \geq q_{th }} \\ q_{g} & =round\left(\frac{q_{x}+Q_{x}}{2}-s \cdot\left(Q_{x}\left(a \cdot S_{x}^{2} q_{x}^{2}+b \cdot S_{x} Q_{x}+c\right)\right)\right) \end{aligned} \\ (6)$$

卡片4:

插图：src/assets/slides/layerNorm.png

归一化层优化 归一化层的约束合并流程与常规策略略有不同：在将 $$q_{\mu_{i}}$$ 与 $$q_{t_{i}}$$、$$q_{s_{i}}$$ 完成合并后，我们并未将 $$q_{\sigma_{i}}$$ 与 $$q_{y_{ij}}$$ 进行合并 —— 此举是为了避免算术开销与承诺开销增大至原来的N倍。最终，归一化层的取整约束数量从 $$3s+2sd$$ 降至 $$s+sd$$，相较于原始归一化层方案，取整约束总数减少了近 50%。

$$\begin{aligned} & q_{\sigma_{i}}=round\left(\sqrt{\frac{\sum_{j=1}^{d}\left(q_{x_{i j}} \cdot d-\sum_{j=1}^{d} q_{x_{i j}}\right)^{2}}{d^{2}}}\right) \\ & q_{y_{i j}}=round\left(\frac{S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot \frac{q_{x_{i j} \cdot d}-\sum_{j=1}^{d} q_{x_{i j}}}{q_{\sigma_{i}} \cdot d}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned} \\ (7)$$



## 穿插页3

标题：3.3 电路压缩

Bullet Points:

- LLM场景下的零开销压缩和矩阵乘法特化压缩

## 第十二页

> 
> **摘要句**：现有 ZKP 框架在多线程并行化方面表现欠佳。sVOLE 系统受制于高昂的**通讯开销**，而 GKR 系统则困于**深层电路的同步开销** 。zkGPT 发现，即便在 `emp-zk` 等先进框架中，单纯增加算力也难以突破通讯与同步带来的性能瓶颈，这促使我们转向“电路压缩”这一底层拓扑变革 。
> 
> 

---

### 🎨 页面布局大纲

#### **1. 顶部视觉中心：并行加速比的停滞 (Illustration)**

* **展示内容**：对比两种不同架构在多线程下的表现。
* **视觉逻辑**：左侧图：src/assets/slides/throughput.png，右侧图src/assets/slides/parreal-2.png
* 
**核心元素**：引用 `emp-zk`  的测试结论——通讯带宽限制下，算力倍增仅带来不到 10% 的提升。



#### **2. 核心挑战分析 (1x3 布局)**

* **sVOLE 系统的“通讯墙”** 🧱
* 
**现状**：基于 sVOLE 的系统（如Scalable ZKP，Efficient and Extensible ZKP ）面临极高的网络通讯负载 。


* 
**缺憾**：在高带宽消耗下，增加计算资源对整体性能的边际贡献极低 。实验证明，当网络成为瓶颈，算力翻倍也无法带来实质加速 。




* **GKR 系统的“同步锁”** 🔒
* 
**现状**：并行操作被局限在单层的求和检验（Sumcheck）内部 。


* 
**缺憾**：由于神经网络层数极深，每层计算量相对细碎，导致频繁的线程同步操作在总耗时中占比过高 ，严重的同步开销抵消了并行收益。




* **逐层依赖的“拓扑枷锁”** ⛓️
* 
**现状**：GKR 电路存在严格的逻辑先后顺序（若 $b$ 依赖$a$ ，则 $b$ 必须在 $a$ 之后） 。


* 
**挑战**：在不改变电路拓扑的前提下，试图直接“压缩”电路深度在数学上几乎是不可能的 。这要求我们必须引入一种新的机制来打破这种天然的串行依赖 。

引用：
Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng,Yuan Zhang, Haomiao Yang, and Tianwei Zhang.Scal-able zero-knowledge proofs for non-linear functions inmachine learning.In33rd USENIX Security Symposium(USENIX Security 24), pages 3819–3836, 2024.

Tao Lu, Haoyu Wang, Wenjie Qu, Zonghui Wang, JinyeHe, Tianyang Tao, Wenzhi Chen, and Jiaheng Zhang.An efficient and extensible zero-knowledge proof frame-work for neural networks.Cryptology ePrint Archive,2024.

## 第十三页

零开销电路压缩 —— 承诺驱动的拓扑解耦

> 
> **摘要句**：受 Plonk 证明系统启发，**zkGPT** 通过将中间计算结果作为“建议（Advice）”在输入层进行预先承诺，彻底消除了 GKR 电路中的逐层拓扑依赖 。这一机制允许将多个原本串行的子电路横向整合为极宽且极浅的结构，且由于中间值承诺本就是协议必需，该优化实现了**零额外开销**的并行度飞跃 。
> 
> 

---

### 🎨 React Slide 页面布局规划

#### **1. 顶部全景：从“强制串行”到“拓扑独立” (Banner Image)**

* **展示内容**：插图src/assets/slides/zero-cost.png。
* **核心逻辑**：
* 
**Before**：深层电路中 $b$ 依赖 $a$，必须位于 $a$ 之后，受 Fiat-Shamir 变换限制只能层内并行 。


* **The Key**：中间结果在输入层“提前挂载”承诺（Advice）。
* 
**After**：依赖链条断裂，所有子电路直接从输入层获取数据，瞬间变为拓扑独立，实现横向平铺 。





#### **2. 核心技术卡片 (1x3 布局)**

* **打破拓扑枷锁 (Eliminating Dependencies)** 🔗
* 
**原理**：在 GKR 电路中，如果变量 $b$ 依赖 $a$ ，通常必须串行部署 。


* 
**突破**：通过在输入层对中间结果进行承诺，子电路不再需要等待前一层的实时输出，而是直接从“承诺锚点”读取输入，从而获得拓扑独立性 。




* **零开销压缩 (Zero Overhead Squeeze)** ⚡
* 
**机制**：由于我们的 LLM 电路本身就需要对取整约束的中间结果生成“建议（Advice）”承诺，因此电路压缩无需额外引入任何承诺开销 。


* 
**效率**：这种“顺路而为”的优化，让电路从 $j$ 层直接跃迁至 $(j-i+1)$ 层，极大缩减了电路深度 。




* **并行效率的物理级提升 (Maximizing Parallelism)** 🏎️
* 
**效果**：压缩后的电路形态从“深而窄”转变为“极宽且浅” 。


* 
**红利**：这不仅降低了证明总开销，更重要的是它突破了 Fiat-Shamir 变换对并行范围的限制，让多核处理器的每一分算力都能在单层求和检验中得到饱和利用 。





---

### 🖼️ 插图建议 (电路压缩演进图)

---

## 第十四页

矩阵乘法电路压缩 —— 批处理多矩阵证明协议

> **摘要句**：针对传统 Thaler 协议单次仅能处理单一矩阵乘法的局限，zkGPT 借鉴多通道卷积证明思想，通过**矩阵拼接（Concatenation）**与**批量和检验（Batched Sumcheck）**，实现了对多个矩阵乘法层的横向压缩，将  次协议调用降级为单次高效证明。

---

### 🎨 React Slide 页面布局规划 (逻辑演进风)

#### **1. 顶部：从串行到批处理的架构演进 (Banner Image)**

* **展示内容**：对比传统 GKR 与 zkGPT 批量协议的执行模式。
* **视觉逻辑**：左侧展示 $M$ 个独立的矩阵乘法层，每个都需要触发一次完整的 Sumcheck 流程；右侧展示这些矩阵被拼接为 3D 张量，通过一个统一的“批处理引擎”一次性完成规约。

#### **2. 核心数学推导 (Core Logic)**

* **矩阵拼接建模**：
将 $M$ 个矩阵 $A_i, B_i$ 拼接为三维张量 $A \in \mathbb{F}^{M \times n \times m}$ 与 $B \in \mathbb{F}^{M \times m \times k}$ 。其批量关系式为：

$$V_1(i\|j\| p)=\sum_{c \in\{0,1\}^{\log m}} A(i\|j\| c) \cdot B(i\|c\| p)$$
* **线性组合规约 (Equation 8)**：
通过验证者提供的随机系数$\alpha, \beta$将两个证明目标  $\tilde{V}_1(r_1)$ 和 $\tilde{V}_1(r_2)$ 融合成单个和检验等式：
$$\alpha \cdot \tilde{V}_{1}\left(r_{1}\right)+\beta \cdot \tilde{V}_{1}\left(r_{2}\right) = \sum_{c \in\{0,1\}^{\log m}} [\alpha \tilde{A}\left(r'\| r_{x}'\| c\right) \tilde{B}\left(r'\| c\| r_{y}'\right)+\beta \tilde{A}\left(r''\| r_{x}''\| c\right) \tilde{B}\left(r''\| c\| r_{y}''\right)]$$


#### **3. 技术要点卡片 (1x3 布局)**

* **跨层拓扑独立性** 🧩
* **原理**：利用前文所述的承诺机制，将 $M$ 个子电路在拓扑上完全解耦。
* **收益**：消除了层与层之间的串行等待，为矩阵层的大规模横向合并铺平了道路。


* **批量 Sumcheck 引擎** 🚀
* **改进**：泛化了 Thaler矩阵乘法证明协议 的单目标协议，支持在一次交互中校验整个 3D 张量的乘积关系。
* **指标**：显著降低了交互轮数和验证者的计算负担。


* **通用 Bookkeeping 加速** 🧮
* **特性**：成功将加速Thaler协议使用的的快速 MLE 计算技术迁移至 $M \times n \times m$ 规模的张量。
* **结果**：即使在批处理模式下，簿记表的计算依然保持极高的执行效率。

### 🖼️ 插图建议 (批量矩阵证明流程图)
插图src/assets/slides/batchMatrix.png
