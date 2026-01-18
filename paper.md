摘要

Large Language Models (LLMs) are widely employed for their ability to generate human-like text. However, service providers may deploy smaller models to reduce costs, potentially deceiving users. Zero-Knowledge Proofs (ZKPs) offer a solution by allowing providers to prove LLM inference without compromising the privacy of model parameters. Existing solutions either do not support LLM architectures or suffer from significant inefficiency and tremendous overhead. To address this issue, this paper introduces several new techniques. We propose new methods to efficiently prove linear and nonlinear layers in LLMs, reducing computation overhead by orders of magnitude. To further enhance efficiency, we propose constraint fusion to reduce the overhead of proving non-linear layers and circuit squeeze to improve parallelism. We implement our efficient protocol, specifically tailored for popular LLM architectures like GPT-2, and deploy optimizations to enhance performance. Experiments show that our scheme can prove GPT-2 inference in less than 25 seconds. Compared with state-of-the-art systems such as Hao et al. (USENIX Security’24) and ZKML (Eurosys’24), our work achieves nearly 279× and 185× speedup, respectively.

大型语言模型（LLMs）因其生成类人文本的能力而被广泛应用。然而，服务提供商可能会部署更小的模型以降低成本，这有可能欺骗用户。零知识证明（ZKPs）提供了一种解决方案，允许提供商在不泄露模型参数隐私的情况下证明LLM推理过程。现有的解决方案要么不支持LLM架构，要么存在显著的低效性和巨大的开销。为解决这一问题，本文引入了几种新技术。我们提出了有效证明LLMs中线性层和非线性层的新方法，将计算开销降低了几个数量级。为进一步提高效率，我们提出了约束融合技术以减少证明非线性层的开销，并提出了电路压缩技术以提高并行性。我们实现了专门针对GPT-2等流行LLM架构的高效协议，并通过优化来提升性能。实验表明，我们的方案能够在不到25秒的时间内完成GPT-2推理的证明。与Hao等人（USENIX Security’24）和ZKML（Eurosys’24）等最先进的系统相比，我们的工作分别实现了近279倍和185倍的速度提升。

引言

Recently, Large Language Models (LLMs) (e.g., GPT-4 [2]) have revolutionized dialogue synthesis, applied in ChatBots [3], web search [33], and assisting programmers [63]. Due to their demanding resource requirements, AI companies typically deploy LLMs on cloud servers. Users access these models through APIs. Considering the huge daily serving costs, service providers are incentivized to cheat by using smaller models and giving lower-quality results to save costs. In fact, many users have observed the performance degradation of GPT-4 and ChatGPT [21,22,51] and suspect that OpenAI is using a smaller model. However, the inference process is black-boxed to users. The service providers will not reveal the model for users to validate the service since the model parameters are trade secrets [10]. Hence, it is difficult for users to validate the service’s integrity, e.g., the specified model computes the output.

最近，大型语言模型（LLMs）（例如GPT-4 [2]）彻底改变了对话合成技术，已应用于聊天机器人[3]、网络搜索[33]以及辅助程序员[63]等领域。由于这些模型对资源的要求极高，人工智能公司通常将其部署在云服务器上。用户通过API访问这些模型。考虑到每日高昂的服务成本，服务提供商存在通过使用更小的模型、提供更低质量的结果来节省成本的作弊动机。事实上，许多用户已经观察到GPT-4和ChatGPT的性能下降[21,22,51]，并怀疑OpenAI正在使用更小的模型。然而，推理该过程对用户而言是黑箱操作。由于模型参数属于商业机密，服务提供商不会向用户公开模型供其验证服务[10]。因此，用户很难验证服务的完整性，例如，验证输出是否由指定模型计算得出。

The zero-knowledge proof (ZKP) [29] is a promising solution to prove the integrity of machine learning (ML) services. In ZKP, a prover produces a proof π to convince the verifier that the result of a public function f on public input x and the secret input of the prover w is indeed \(y=f(x, w)\) . The secret input w is usually referred to as the witness. ZKP guarantees that the verifier will output rejection with overwhelming probability if the prover cheats on calculation, while the proof π does not reveal any additional information about the secret w . Using f as the function that represents the calculation of the model, x as user input, and w as model weights within the ZKP protocol, the service provider can prove the correctness of LLM inference. In real-world applications, regulatory authorities can frequently and anonymously query the LLM service and require the service provider to prove the validity of the generated answers via ZKP. If the provider fails to provide the valid proof, they may face penalties. This approach effectively safeguards consumer rights while imposing small overhead on existing infrastructure.

零知识证明（ZKP）[29]是一种很有前景的解决方案，可用于证明机器学习（ML）服务的完整性。在零知识证明中，证明者生成一个证明π，以让验证者相信公共函数f在公共输入$$x$$和证明者的秘密输入$$w$$上的结果确实是$$y=f(x, w)$$。秘密输入w通常被称为见证者。零知识证明确保，如果证明者在计算中作弊，验证者将以极大的概率输出拒绝结果，而证明π不会泄露任何关于秘密w的额外信息。在零知识证明协议中，将$$f$$用作表示模型计算的函数，$$x$$用作用户输入，$$w$$用作模型权重，服务提供商就可以证明大语言模型推理的正确性。在实际应用中，监管机构可以频繁且匿名地查询大语言模型服务，并要求服务提供商通过零知识证明来证实生成答案的有效性。如果提供商无法提供有效的证明，他们可能会面临处罚。这种方法在对现有基础设施造成较小负担的同时，有效地保护了消费者权益。

In recent years, extensive research has been conducted on ZKP for ML, covering a range of models from classic decision trees to modern neural networks (NN). However, most of these works either do not support LLM architectures [9, 18, 19, 35, 37, 40, 61, 68], or support LLMs [10, 31, 41, 55] but face significant limitations, such as inefficiency and high communication overhead. For example, concurrent work [10] requires over an hour to generate a single proof for the inference of GPT-2 [50]. Such lengthy proof generation times render these approaches impractical for real-world applications involving LLMs. The core challenge in developing practical ZKP schemes for LLMs lies in efficiently proving different layers involved in LLMs, such as matrix multiplication, attention [57], GeLU [32], and normalization [5]. This challenge arises for two main reasons: (1) the linear layers in LLMs are large in scale and frequently invoked, making their proof generation time consuming. (2) ZKP primarily operates within arithmetic fields that only support addition and multiplication operations, making it difficult to efficiently prove non-linear layers.

近年来，人们对机器学习的零知识证明（ZKP）进行了广泛研究，涵盖了从经典决策树到现代神经网络（NN）等一系列模型。然而，这些研究大多要么不支持大语言模型（LLM）架构[9, 18, 19, 35, 37, 40, 61, 68]，要么虽然支持大语言模型[10, 31, 41, 55]，但存在明显的局限性，例如效率低下和通信开销大。例如，相关并行研究[10]为GPT-2[50]的推理生成单个证明需要一个多小时。如此漫长的证明生成时间使得这些方法在涉及大语言模型的实际应用中不切实际。为大语言模型开发实用的零知识证明方案的核心挑战在于高效地证明大语言模型所涉及的不同层，如矩阵乘法、注意力机制[57]、GeLU激活函数[32]和归一化[5]。这一挑战的出现主要有两个原因：
（1）大语言模型中的线性层规模庞大且频繁调用，使得它们的证明生成过程耗时。
（2）零知识证明主要在仅支持加法和乘法运算的算术域内运行，这使得高效证明非线性层变得困难。

In this paper, we aim to address the challenge of designing efficient ZKPs for both linear and non-linear layers, with the goal of generating practical ZKPs for GPT models.

在本文中，我们旨在解决为线性层和非线性层设计高效零知识证明（ZKPs）的挑战，目标是为GPT模型生成实用的零知识证明。

Efficient proof for linear layers. The linear layers in LLMs encounter weight matrices that are extremely large. This makes proving matrix multiplications time consuming. Therefore, we first focus on improving the efficiency of these proofs. Thaler et al. [56] proposed a dedicated protocol for verifiable matrix multiplication, which we incorporate into our system. While the algorithm achieves optimal prover time in theory, there remains significant room for improving its practical implementation. In particular, the execution time of this protocol is bottlenecked by the computation of the bookkeeping table for each matrix. The bookkeeping table stores evaluations of the multi-linear extension of each matrix column at a given random point. The classical method [40,56] for this task utilizes the memory method in [58] to evaluate each column’s multi-linear extension. This requires approximately \(4 n \cdot m\) field multiplications per matrix, where n and m represent the number of rows and columns of the matrix, respectively. The major drawback of this method is that it does not leverage certain special properties of matrix elements to reduce computation as we have observed.

线性层的高效证明。大型语言模型（LLMs）中的线性层会遇到极大的权重矩阵。这使得证明矩阵乘法非常耗时。因此，我们首先致力于提高这些证明的效率。Thaler等人[56]提出了一种用于可验证矩阵乘法的专用协议，我们将其整合到了我们的系统中。虽然该算法在理论上实现了最优的证明者时间，但在实际实现方面仍有很大的改进空间。特别是，该协议的执行时间受到每个矩阵的记账表计算的限制。记账表存储了在给定随机点处每个矩阵列的多线性扩展的评估结果。用于此任务的经典方法[40,56]利用[58]中的内存方法来评估每个列的多线性扩展。这大约需要 $$4n\cdot m$$ 次域乘法运算（其中n和m分别表示矩阵的行数和列数）。正如我们所观察到的，这种方法的主要缺点是它没有利用矩阵元素的某些特殊性质来减少计算量。

We propose a grouping algorithm to address this bottleneck efficiently, reducing the number of field multiplications involved in [56] to approximately half. We further accelerate our grouping algorithm by leveraging two key properties of our matrix elements: (1) the presence of many padded zeros due to sumcheck requirements, and (2) the relatively small range of values resulting from quantization. By utilizing our proposed method, the prover’s bottleneck shifts to \(n \cdot m\) field additions. Since field multiplications are several times more expensive than field additions, our algorithm achieves nearly a tenfold acceleration on this theoretically optimal protocol. 

我们提出了一种分组算法来有效解决这一瓶颈，将[56]中涉及的域乘法数量减少到大约一半。我们通过利用矩阵元素的两个关键特性进一步加速了分组算法：
（1）由于和校验的要求，存在许多填充的零；
（2）量化导致的值范围相对较小。通过使用我们提出的方法，证明者的瓶颈转移到了 $$n \cdot m$$ 域加法。由于域乘法的开销是域加法的数倍，我们的算法在这一理论上最优的协议上实现了近十倍的加速。

Efficient proof for non-linear layers. Proving non-linear layers also poses challenges in ZKP due to the involvement of ZKP-unfriendly operations such as division, square root, and exponentiation. Previous work based on floating-point circuits [61] or numerical iterations [31] incurs high overhead when proving these operations. For example, [61] requires thousands of relations to prove division and exponentiation operations. The inefficiency of existing methods stems from simulating non-arithmetic computations using arithmetic operations. To address this issue, we propose to use the computation result as advice, instead of simulating the computation in the arithmetic field. We found that, with the use of advice, division and square root operations can be proved by a single range relation. For exponentiation operations, we prepare a lookup table containing all possible evaluations of the expo

非线性层的高效证明。 在零知识证明（ZKP）中，证明非线性层也面临挑战，因为涉及到除法、平方根和指数运算等对ZKP不友好的操作。基于浮点电路[61]或数值迭代[31]的先前工作在证明这些操作时会产生高额开销。例如，[61]需要数千个关系来证明除法和指数运算。现有方法的低效源于使用算术运算来模拟非算术计算。为了解决这个问题，我们建议将计算结果用作辅助信息，而不是在算术域中模拟计算。我们发现，通过使用辅助信息，除法和平方根运算可以通过单个范围关系来证明。对于指数运算，我们准备了一个查找表，其中包含指数的所有可能取值幂运算结果。然后，每次幂运算都可以通过对查找表的一次查询来验证。通过利用辅助信息，我们的方法将证明所需的关系数量减少了几个数量级，显著降低了证明者在非线性层的开销。为了证明范围关系和幂运算，我们采用了最新的查找方案Lasso[53]。为了证明涉及的算术关系，我们采用了GKR协议[30]。通过整合上述提出的技术，我们开发了一个能够高效证明不同大语言模型层的证明系统。

[图片]

Compared with existing ZKP schemes for LLMs [10,31, 41, 55], our system offers significant advantages in the following aspects: (1) Prover efficiency. Our efficient design for proving both linear and non-linear layers greatly reduces the cost of proving LLMs. For example, [55] directly uses the protocol in [56] to prove matrix multiplication. Under the same settings, our system is nearly ten times faster than [55] in proving these layers due to the efficiency of our algorithm. Additionally, our system can prove all normalization layers in a GPT-2 model in less than 30 seconds, whereas Hao et al. [31] requires more than 4000 seconds. (2) Noninteractive and light communication. Our system can be easily transformed into a non-interactive proof using the Fiat-Shamir Transformation [20], enabling the proof to be downloaded and publicly verified offline. In contrast, previous VOLE-based solutions [31,41] cannot be converted to non-interactive proofs. Additionally, VOLE-based solutions require gigabytes of data transfer between the prover and verifier, whereas our method is communication-efficient, with a proof size of 101 KB.

与现有的用于大型语言模型的零知识证明方案[10,31,41,55]相比，我们的系统在以下方面具有显著优势：
（1）证明者效率。我们针对线性层和非线性层证明的高效设计，大幅降低了大型语言模型的证明成本。例如，[55-zkllm]直接使用[56 -Thaler]中的协议来证明矩阵乘法。在相同设置下，由于我们算法的高效性，我们的系统在证明这些层时的速度几乎是[55]的十倍。此外，我们的系统能够在不到30秒的时间内证明GPT-2模型中的所有归一化层，而Hao等人[31]则需要超过4000秒。
（2）非交互式和轻量级通信。我们的系统可以通过Fiat-Shamir变换[20]轻松转换为非交互式证明，使得证明可以下载并进行离线公开验证。相比之下，之前基于VOLE的解决方案[31,41]无法转换为非交互式证明。此外，基于VOLE的解决方案需要在证明者和验证者之间传输千兆字节的数据，而我们的方法通信效率高，证明大小仅为101 KB。

Performance improvement techniques. Although our system demonstrates several advantages, further optimizations are essential to ensure its applicability in real-world scenarios. Specifically, we aim to generate proof for GPT-2 inference within one minute on a CPU server. To achieve this, we perform comprehensive optimizations at both the constraint and circuit levels.

性能改进技术。尽管我们的系统展示了若干优势，但进一步的优化对于确保其在实际场景中的适用性至关重要。具体而言，我们的目标是在CPU服务器上在一分钟内生成GPT-2推理的证明。为实现这一目标，我们在约束和电路层面都进行了全面的优化。

Constraints in ZKPs are essentially equations that define the computational relationships between variables. In our system, the constraints correspond to the computation process of the LLM. These constraints are then converted into arithmetic and non-arithmetic relations. Non-arithmetic relations include range and exponentiation relations. Finally, our backend proves these relations. The workflow is illustrated in Figure 1. Our improvements consist of two key components: constraint fusion and circuit squeeze.

零知识证明（ZKPs）中的约束本质上是定义变量之间计算关系的方程。在我们的系统中，这些约束对应着大语言模型（LLM）的计算过程。随后，这些约束会被转化为算术关系和非算术关系。非算术关系包括范围关系和指数关系。最后，我们的后端会对这些关系进行证明。该工作流程如图1所示。我们的改进包括两个关键部分：约束融合和电路压缩。

At the constraint level, we propose a generalized optimization technique called constraint fusion. This technique aims to combine the computation of two adjacent rounding constraints, thereby reducing the overall number of rounding constraints. In our system, range relations are introduced for checking the correctness of rounding constraints; however, the large number of range relations becomes a bottleneck during the proof generation. By reducing the number of rounding constraints, we can alleviate the associated range relations, thereby mitigating prover overhead. Importantly, our constraint fusion technique preserves the original computational precision. After applying constraint fusion, we significantly reduce the proving cost of different LLM layers.

在约束层面，我们提出了一种名为约束融合的广义优化技术。该技术旨在合并两个相邻舍入约束的计算，从而减少舍入约束的总数。在我们的系统中，引入了范围关系来检查舍入约束的正确性；然而，大量的范围关系成为了证明生成过程中的瓶颈。通过减少舍入约束的数量，我们可以减少相关的范围关系，进而降低证明器的开销。重要的是，我们的约束融合技术保留了原始的计算精度。应用约束融合后，我们显著降低了不同大语言模型层的证明成本。

At the circuit level, we propose a technique called circuit squeeze to accelerate the prover. We observed existing GKRbased systems [6,40] cannot effectively utilize multi-thread parallelism. Profiling reveals that the low utilization stems from the cost of thread synchronization during the sumcheck at each layer. Our circuit squeeze significantly enhances parallelism by reducing circuit depth and increasing the number of gates per layer. This optimization is possible due to the topological independence of subcircuits responsible for verifying each rounding constraint. This independence arises from our design choice to store the outputs of rounding computations as advice in the input layer, rather than computing them directly. For matrix multiplication layers not connected to standard GKR-style gates, we extend the protocol from [56] to support proving multiple matrix multiplications simultaneously. Our method provides substantial acceleration for the LLM circuit by eliminating sequential dependencies in proving computations across different NN layers.

在电路层面，我们提出了一种名为电路压缩的技术来加速证明器。我们观察到现有的基于GKR的系统[6,40]无法有效利用多线程并行性。性能分析表明，利用率低的原因在于每层求和检查期间线程同步的开销。我们的电路压缩通过减少电路深度和增加每层的门数量，显著提高了并行性。这种优化之所以可行，是因为负责验证每个舍入约束的子电路在拓扑上是独立的。这种独立性源于我们的设计选择，即把舍入计算的输出作为提示存储在输入层，而不是直接计算它们。对于未连接到标准GKR风格门的矩阵乘法层，我们扩展了[56]中的协议，以支持同时证明多个矩阵乘法。我们的方法通过消除不同神经网络层中证明计算的顺序依赖性，为大语言模型电路提供了显著的加速。

Our key contributions are summarized as follows.

我们的主要贡献总结如下。

1. We are the first to present a practical ZKP design for LLMs under general settings. Our system overcomes the inefficiencies and limitations of existing works, particularly those related to large communication overhead and hardware requirements. The framework is compatible with LLMs utilizing prevalent architectures such as GPT-2 [50] and is capable of proving its inference under 25 seconds.
  
       我们首次提出了一种适用于通用场景下大型语言模型的实用零知识证明设计。我们的系统克服了现有研究的低效性和局限性，特别是那些与巨大通信开销和硬件要求相关的问题。该框架与采用GPT-2[50]等主流架构的大型语言模型兼容，并能在25秒内完成其推理证明。
  
2. We propose efficient proof constructions for linear and non-linear layers. For linear layers, we propose a new algorithm to accelerate the matrix multiplication protocol in [56], reducing its concrete computation cost by orders of magnitude. For non-linear layers, we propose efficient methods based on advice to prove different ZKP-unfriendly operations. This reduces the proving cost by orders compared with existing prevalent solutions. To further enhance our system’s efficiency, we propose constraint fusion, reducing the number of range relations to prove. Additionally, We propose circuit squeeze, which offers substantial parallelism acceleration by eliminating the sequential dependency in proving different NN layers.
  
        我们提出了针对线性层和非线性层的高效证明构造方法。对于线性层，我们提出了一种新算法来加速[56]中的矩阵乘法协议，将其具体计算成本降低了多个数量级。对于非线性层，我们基于建议提出了高效方法来证明不同的零知识证明不友好操作。与现有的主流解决方案相比，这将证明成本降低了多个数量级。为了进一步提高我们系统的效率，我们提出了约束融合，减少了需要证明的范围关系数量。此外，我们提出了电路压缩，通过消除证明不同神经网络层时的顺序依赖性，提供了显著的并行加速。
  
3. We conduct extensive experiments on real-world CPU servers to validate the efficiency of our system. Results show that our implementation achieves over 279× speedup compared to Hao et al. (USENIX Security’24) and 185× speedup over the state-of-the-art Plonk-based approach [10] (Eurosys’24). Even compared to the concurrent VOLEbased scheme [41], our non-interactive system delivers a 5.1× speedup in prover time and reduces the proof size by 23,000×.
  
        我们在真实的CPU服务器上进行了大量实验，以验证我们系统的效率。结果表明，与Hao等人（USENIX Security’24）的方案相比，我们的实现实现了超过279倍的加速；与最先进的基于Plonk的方法[10]（Eurosys’24）相比，实现了185倍的加速。即使与同时期的基于VOLE的方案[41]相比，我们的非交互式系统在证明者时间上也实现了5.1倍的加速，并将证明大小减少了23,000倍。
  
2 背景

2.1 大语言模型与量化

An LLM primarily consists of L stacked transformer blocks [57]. Each transformer block comprises various layers, including matrix multiplication, normalization (LLMs use layer normalization [5]), attention, and GeLU. The input to an LLM is an embedding matrix x of dimensions \(s ×d\) , where s is the length of text tokens, d enotes the hidden dimension size of the LLM. After x passes through the initial LLM transformer block, the output is a matrix f with dimensions \(s ×d\) This matrix f is then passed to the next transformer block. The process repeats through all L blocks.

大语言模型（LLM）主要由L个堆叠的Transformer块组成[57]。每个Transformer块包含多个层，包括矩阵乘法、归一化（大语言模型使用层归一化[5]）、注意力机制和GeLU激活函数。大语言模型的输入是一个维度为$$s ×d$$的嵌入矩阵$$x$$，其中$$s$$是文本标记的长度，$$d$$表示大语言模型的隐藏维度大小。$$x$$经过初始的大语言模型Transformer块后，输出是一个维度为$$s ×d$$的矩阵$$f$$。然后，这个矩阵$$f$$被传递到下一个Transformer块。这个过程会在所有L个块中重复进行。

Real number calculations in ML models pose significant challenges for ZKP. Most ZKP approaches for ML [10,18,19, 35,40,41,55] utilize quantization to convert real numbers to integers, making computations easier to prove. We adopt the quantization approach from zkCNN [40], where a real number x is mapped to an integer q using the formula $$x=S(q-z)$$. S denotes a floating-point number representing the quantization scale, and z is an integer known as the zero-point. All values of LLM parameters and intermediate results in computation are expressed as Q -bit integers q . The scale S and zero-point z are typically shared within a NN layer or tensor.

机器学习模型中的实数计算给零知识证明（ZKP）带来了重大挑战。大多数用于机器学习的零知识证明方法[10,18,19,35,40,41,55]都利用量化将实数转换为整数，使计算更易于证明。我们采用了zkCNN[40]中的量化方法，其中实数x通过公式$$x=S(q-z)$$映射到整数q。S表示代表量化尺度的浮点数，z是被称为零点的整数。计算中大型语言模型（LLM）参数和中间结果的所有值都表示为Q位整数q。尺度S和零点z通常在神经网络层或张量内共享。

When two numbers are added and their scales are the same, we add their integer parts: $$x_{1}+x_{2}=S(q_{x_{1}}-z_{1}+q_{x_{2}}-z_{2})$$ However, when multiplying two numbers, we must perform rescaling to avoid overflow. Specifically, when multiplying $$x=S_{x} q_{x}$$ and $$y=S_{y} q_{y}$$ to obtain $$z=S_{z} q_{z}$$ (in this and subsequent derivations, we neglect the zero-point for simplicity), we compute $$q_{z}=round(\frac{C_{1}}{C_{2}} \cdot q_{x} \cdot q_{y})$$ , where $$C_{1}$$ and $$C_{2}$$ are Q -bit integers that ensure $$\frac{C_{1}}{C_{2}} ≈\frac{S_{x} \cdot S_{y}}{S_{z}}$$ . This approach allows floating-point addition and multiplication to be approximated through integer computation. 

当两个数字相加且它们的标度相同时，我们将它们的整数部分相加：$$x_{1}+x_{2}=S(q_{x_{1}}-z_{1}+q_{x_{2}}-z_{2})$$。然而，当两个数字相乘时，我们必须进行重新标度以避免溢出。具体来说，当将$$x=S_{x} q_{x}$$和$$y=S_{y} q_{y}$$相乘得到$$z=S_{z} q_{z}$$时（在本文及后续推导中，为简单起见，我们忽略零点），我们计算$$q_{z}=round(\frac{C_{1}}{C_{2}} \cdot q_{x} \cdot q_{y})$$，其中$$C_{1}$$和$$C_{2}$$是Q位整数，可确保$$\frac{C_{1}}{C_{2}} ≈\frac{S_{x} \cdot S_{y}}{S_{z}}$$。这种方法允许浮点加法和乘法通过整数计算来近似。(round 指的是四舍五入取整操作)

2.2 适用于机器学习友好型电路的GKR

In our system, the computation steps of the quantized LLM are converted into constraints. And relations to prove are derived from constraints. These relations generally fall into two types. The first type is arithmetic relations, composed of additions and multiplications. We prove the arithmetic relations by converting them into an arithmetic circuit and using the GKR protocol [30]. The second type is non-arithmetic relations, such as range relations and exponentiation relations. They are proved by the Lasso protocol [53] introduced in Section 2.3.

在我们的系统中，量化大语言模型的计算步骤被转化为约束条件。需要证明的关系从这些约束条件中推导得出。这些关系通常分为两类。第一类是算术关系，由加法和乘法构成。我们通过将其转化为算术电路并使用GKR协议[30]来证明这些算术关系。第二类是非算术关系，例如范围关系和指数关系。它们通过2.3节介绍的Lasso协议[53]来证明。

The GKR protocol [30] uses the sumcheck protocol [42] as a building block to prove circuits consisting of addition and multiplication gates. Each gate takes at most two inputs from the previous layer and computes the result.

GKR协议[30]使用和检验协议[42]作为构建块，来证明由加法门和乘法门组成的电路。每个门最多接收来自前一层的两个输入并计算结果。

GKR protocol is widely adopted in ZKP due to its efficiency. However, the classical GKR protocol has a significant limitation under many ML scenarios: The weight matrices of ML models are committed in the input layer. Since each gate only receives input from the preceding layer, these weights must be relayed across the circuit to reach the desired layer. This process introduces numerous additional gates, leading to high computational overhead.

GKR协议因其高效性在零知识证明（ZKP）中被广泛采用。然而，经典的GKR协议在许多机器学习场景下存在一个显著局限：机器学习模型的权重矩阵被提交在输入层。由于每个门仅接收来自前一层的输入，这些权重必须通过电路中继才能到达目标层。这一过程会引入大量额外的门，从而导致较高的计算开销。

Define identity function $$e q(x, y)$$ , which takes two bitstrings x and y of the same length as input. $$e q(\cdot, \cdot)$$ returns 1 when $$x=y$$ ; otherwise returns 0. Suppose $$\tilde{e q}(\cdot, \cdot)$$ is the multilinear extension of $$e q(\cdot, \cdot)$$ . $$\tilde{e q}(x, y)=\prod_{i=1}^{\ell}((1-x_{i})(1-y_{i})+$$ $$x_{i} y_{i})$$ .

定义单位函数$$e q(x, y)$$，它接收两个长度相同的位串x和y作为输入。当$$x=y$$时，$$e q(\cdot, \cdot)$$返回1；否则返回0。假设$$\tilde{e q}(\cdot, \cdot)$$是$$e q(\cdot, \cdot)$$的多线性扩展。$$\tilde{e q}(x, y)=\prod_{i=1}^{\ell}((1-x_{i})(1-y_{i})+ x_{i} y_{i})$$。

Definition 1 (Multi-linear Extension [13]). Let $$V:$$ $${0,1}^{\ell} \to \mathbb{F}$$ be a function. The multi-linear extension of V is the unique polynomial $$\tilde{V}: \mathbb{F}^{\ell} \to \mathbb{F}$$ such that $$\tilde{V}(x_{1}, x_{2}, ..., x_{\ell})=$$ $$V(x_{1}, x_{2}, ..., x_{\ell})$$ for all $$x_{1}, x_{2}, ..., x_{\ell} \in{0,1}$$ . $$\tilde{V}$$ can be expressed as $$\tilde{V}(x_{1}, x_{2}, ..., x_{\ell})=\sum_{b \in{0,1}^{\ell}} \tilde{e q}(x, b) \cdot V(b)$$

定义1（多线性扩展[13]）。令$$V:$$ $${0,1}^{\ell} \to \mathbb{F}$$ 为一个函数。V的多线性扩展是唯一的多项式$$\tilde{V}: \mathbb{F}^{\ell} \to \mathbb{F}$$，使得对于所有$$x_{1}, x_{2}, ..., x_{\ell} \in{0,1}$$，都有$$\tilde{V}(x_{1}, x_{2}, ..., x_{\ell})=$$ $$V(x_{1}, x_{2}, ..., x_{\ell})$$。$$\tilde{V}$$可以表示为$$\tilde{V}(x_{1}, x_{2}, ..., x_{\ell})=\sum_{b \in{0,1}^{\ell}} \tilde{e q}(x, b) \cdot V(b)$$。

To resolve the above limitation of GKR, [40,69] introduced an elegant circuit construction alongside an extension of the GKR protocol. They modified the definitions of addition and multiplication gates to enable them to receive input either from the preceding layer or from the input layer directly. This reduces the need to relay values from the input layer. For more details, please refer to [40]. This particular circuit configuration is referred to as a "machine learning-friendly circuit" (ML-friendly circuit).

为解决GKR的上述局限性，[40,69]提出了一种巧妙的电路构造，并对GKR协议进行了扩展。他们修改了加法门和乘法门的定义，使其能够接收来自前一层或直接来自输入层的输入。这减少了从输入层中继值的需求。更多细节请参考[40]。这种特定的电路配置被称为“机器学习友好型电路”（ML友好型电路）。

Following the notations in [40], we define a function $$V_{i}$$ : $${0,1}^{s_{i}} \to F$$ that takes a binary string b and returns the output of gate b in layer i . With this definition, $$V_{0}$$ corresponds to the input layer, and $$V_{d}$$ corresponds to the circuit output. We denote the multi-linear extension of $$V_{i}$$ as $$\tilde{V}_{i}$$ . We also denote the subset of values in the input layer that connect to the i -th layer as $$V_{i, in }$$ , with its multi-linear extension denoted as $$\tilde{V}_{i, i n}(\cdot)$$ .

遵循文献[40]中的符号，我们定义函数$$V_{i}$$ : $${0,1}^{s_{i}} \to F$$，它接收一个二进制字符串b并返回第i层中门b的输出。根据这个定义，$$V_{0}$$ 对应输入层，$$V_{d}$$对应电路输出。我们将$$V_{i}$$的多线性扩展记为$$\tilde{V}_{i}$$。我们还将输入层中连接到第i层的值的子集记为$$V_{i, in }$$，其多线性扩展记为$$\tilde{V}_{i, i n}(\cdot)$$。

At the i -th circuit layer, the prover and verifier invoke the sumcheck protocol to reduce two evaluations of $$\tilde{V}_{i}$$ to two evaluations of $$\tilde{V}_{i-1}(\cdot)$$ and two evaluations of $$\tilde{V}_{i, i n}(\cdot)$$ .

在第i个电路层，证明者和验证者调用和检查协议，将$$\tilde{V}_{i}$$的两次求值简化为$$\tilde{V}_{i-1}(\cdot)$$的两次求值以及$$\tilde{V}_{i, i n}(\cdot)$$的两次求值。

When reaching the input layer, the verifier has received two evaluations of $$\tilde{V}_{i, i n}(\cdot)$$ for the input at each layer. To combine these evaluations into a single evaluation of the multi-linear extension of the input $$\tilde{V}_{in }(\cdot)$$ , the prover and verifier invoke the sumcheck protocol.

到达输入层时，验证者已经收到了针对每一层输入的$$\tilde{V}_{i, i n}(\cdot)$$的两次评估结果。为了将这些评估结果合并为输入$$\tilde{V}_{in }(\cdot)$$的多线性扩展的单次评估结果，证明者和验证者会调用和检验协议。

2.3 查找协议和范围证明支持

Lookup protocols are key components in ZKPs to prove nonarithmetic relations. They allow the prover to convince the verifier that a secret vector is contained within a public table. Specifically, for a vector $$H \in \mathbb{F}^{m}$$ , the prover proves that each element of H exists within $$T \in \mathbb{F}^{n}$$ , where T is a public table of size $$n$$ , and m is the number of queries to the table.

查找协议是零知识证明（ZKPs）中证明非算术关系的关键组件。它们允许证明者向验证者证明一个秘密向量包含在一个公共表中。具体来说，对于向量$$H \in \mathbb{F}^{m}$$，证明者要证明H的每个元素都存在于$$T \in \mathbb{F}^{n}$$中，其中T是一个大小为$$n$$的公共表，m是对该表的查询次数。

In our approach, we utilize lookup protocols to prove exponentiation relations and range relations. When verifying the range relation $$\ell_{i} ≤x_{i} ≤r_{i}$$ for $$i=0,1, ..., m-1$$ , we can transform it into proving $$0 ≤x_{i}-\ell_{i} ≤t$$ and $$0 ≤r_{i}-x_{i} ≤t$$ . $$\ell_{i}$$ and $$r_{i}$$ are integers, and $$t$$ is defined as the maximum value of $$r_{i}-\ell_{i}$$ . We then construct a lookup table T containing numbers $$0,1, ..., t$$ . Using the lookup protocol, we check that all $$x_{i}-\ell_{i}$$ and $$r_{i}-x_{i}$$ are in the table T, thus proving the m range relations. In our scenario, $$t$$ may be quite large, potentially exceeding $$232$$ , resulting in a huge table size. Such large tables are infeasible for most existing lookup table approaches [16,23,66,67], as these approaches either require prover time linear in the table size n or need preprocessing time of $$O(n log n)$$

在我们的方法中，我们利用查找协议来证明指数关系和范围关系。在验证$$\ell_{i} ≤x_{i} ≤r_{i}$$的范围关系$$i=0,1, ..., m-1$$时，我们可以将其转化为证明$$0 ≤x_{i}-\ell_{i} ≤t$$和$$0 ≤r_{i}-x_{i} ≤t$$。$$\ell_{i}$$和$$r_{i}$$是整数，且$$t$$被定义为$$r_{i}-\ell_{i}$$的最大值。然后，我们构建一个包含数字$$0,1, ..., t$$的查找表T。利用查找协议，我们检查所有$$x_{i}-\ell_{i}$$和$$r_{i}-x_{i}$$都在表T中，从而证明m个范围关系。在我们的场景中，$$t$$可能非常大，有可能超过$$2^{32}$$，导致表的规模巨大。这样的大型表对于大多数现有的查找表方法[16,23,66,67]来说是不可行的，因为这些方法要么需要与表大小n成线性关系的证明者时间，要么需要$$O(n log n)$$的预处理时间。

However, a recent advancement in lookup protocols, Lasso [53], addresses this problem. When the table is structured—meaning that the query to the table can be decomposed into sub-queries to much smaller subtables—the prover’s cost in Lasso, for any integer parameter $$c>1$$ , is dominated by committing to $$3 \cdot c \cdot m+c \cdot n^{1 / c}$$ field elements. The table we use in our scheme to check range relations satisfies the structured table requirement in Lasso. Moreover, the exponentiation table utilized in our scheme is relatively small. Therefore, despite the exponentiation table being unstructured, Lasso achieves an efficient complexity of $$O(n+m)$$ . For technical details of Lasso, please refer to [53]. For technical details of integrating Lasso into GKR, please refer to Appendix A.

然而，查找协议方面的一项最新进展——Lasso[53]解决了这一问题。当表格是结构化的（即对该表格的查询可以分解为对更小子表格的子查询）时，对于任何整数参数$$c>1$$，Lasso中证明者的成本主要在于对$$3 \cdot c \cdot m+c \cdot n^{1 / c}$$个域元素进行承诺。我们的方案中用于检查范围关系的表格满足Lasso中的结构化表格要求。此外，我们的方案中使用的指数表相对较小。因此，尽管该指数表是非结构化的，Lasso仍实现了$$O(n+m)$$的高效复杂度。有关Lasso的技术细节，请参见[53]。有关将Lasso集成到GKR中的技术细节，请参见附录A。

3 技术概述

An LLM consists of many linear and non-linear layers. To ensure applicability in real-world scenarios, a practical ZKP system for LLMs should be able to efficiently prove both types of layers. In this paper, we design efficient proofs for linear and non-linear layers in LLMs.

大型语言模型（LLM）由多个线性层和非线性层构成。为确保在实际场景中的适用性，一个实用的大型语言模型零知识证明（ZKP）系统需能高效地为这两类层提供证明。本文中，我们为大型语言模型的线性层和非线性层设计了高效的证明方案。

Efficient proof for linear layers. Our proof of linear layers is based on the well-known protocol in [56] to prove matrix multiplication. This protocol is adopted directly in many existing ZKP for ML systems [6,40,55]. It proves the multiplication of matrix A with shape $$n ×m$$ and matrix B with shape $$m ×k$$ results in matrix C . This protocol achieves a theoretical complexity of $$O(n m+m k)$$ , which is optimal. However, we identified significant opportunities to improve its practical implementation by notably reducing the field operations required by the protocol.

我们针对线性层的证明基于文献 [56] 中著名的矩阵乘法验证协议，该协议已被众多现有的机器学习零知识证明（ZKP for ML）系统 [6,40,55] 直接采用。该协议可验证形状为$$n ×m$$的矩阵 A 与形状为$$m ×k$$的矩阵 B 相乘后，结果是否为矩阵 C，其理论复杂度达到最优的$$O(n m+m k)$$。然而，我们发现通过显著减少协议所需的域运算量，其实际执行效率仍有巨大提升空间。

The time cost of [56] is dominated by computing the bookkeeping table for the input matrices A and B . We propose a grouping algorithm to accelerate the computation of the bookkeeping table. Grouping performs many dot products between input matrix elements and precomputed $$\tilde{e q}$$ evaluations, effectively halving field multiplications.

文献 [56] 的时间开销主要由输入矩阵 A 和 B 的记账表（bookkeeping table）计算过程决定。我们提出一种分组算法（grouping algorithm）来加速该记账表的计算：通过对输入矩阵元素与预计算的多线性扩展单位函数（$$\tilde{e q}$$）结果执行大量点积运算，可将域乘法（field multiplication）的数量有效减少一半。

Further optimization opportunities arise from leveraging the properties of matrix elements in our scenario. Due to the requirement of sumcheck, the matrix dimensions are padded to powers of 2 with zero. During each dot product computation, we skip these zero elements, saving numerous field operations. Additionally, due to quantization, all matrix field elements have relatively small values. Thus we accelerate computation by precomputing field multiplication results.

在我们的应用场景中，还可通过利用矩阵元素的特性进一步优化。受和检验（sum-check）的要求限制，矩阵维度需填充为 2 的幂次，填充过程中会引入大量零元素。在每次点积运算时，我们会跳过这些零元素，从而节省大量域运算（field operations）。此外，经过量化处理后，所有矩阵的域元素数值范围相对较小，因此我们通过预计算域乘法（field multiplication）结果的方式提升运算效率。

As a result of these optimizations, our final implementation of bookkeeping table computation for matrix A is bottlenecked by $$n \cdot m$$ field additions. In contrast, the classical implementation in [40, 56] consumes $$2^{\lceil log n\rceil+\lceil log m\rceil+1}$$ field multiplications and $$2^{\lceil log n\rceil+\lceil log m\rceil}$$ field additions. In many cases, this amounts to approximately $$4 n \cdot m$$ field multiplications. Given that field multiplications are several times more expensive than field additions [27, 44], our optimization is estimated to reduce the overhead of [56]’s protocol by nearly an order of magnitude.

经过这些优化，我们针对矩阵 A 的记账表计算的最终实现，其性能瓶颈变为$$n \cdot m$$次域加法。相比之下，文献 [40, 56] 中的传统实现需要消耗$$2^{\lceil log n\rceil+\lceil log m\rceil+1}$$次域乘法和$$2^{\lceil log n\rceil+\lceil log m\rceil}$$次域加法，且在多数情况下，域乘法的次数约为$$4 n \cdot m$$次。由于域乘法的计算成本是域加法的数倍 [27, 44]，因此我们的优化预计能将文献 [56] 协议的开销降低近一个数量级。

Efficient proof for non-linear layers. Non-linear functions in LLMs are composed of division, square root, and exponentiation operations, which are not ZKP-friendly. Previous work [31,61] proved these operations with hundreds or even thousands of relations, thus incurring high overhead. To resolve this inefficiency, inspired by the idea of checking advice correctness in [26,28], we propose to check division, square root, and exponentiation in one non-arithmetic relation.

非线性层的高效证明. 大型语言模型（LLMs）中的非线性函数包含除法、平方根和指数运算，这些运算对零知识证明（ZKP）并不友好。现有研究 [31,61] 需通过数百甚至数千个关系来证明这些运算，因此带来了极高的开销。为解决这一低效问题，我们受文献 [26,28] 中 “通过辅助信息（advice）验证正确性” 思路的启发，提出仅用一个非算术关系即可完成除法、平方根和指数运算的证明。

Take division as an example. The division of quantized $$x,y$$ is $$z=round(\frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}})$$ , where $$C_{1}$$ , $$C_{2}$$ are integers such that $$\frac{C_{1}}{C_{2}} ≈\frac{S_{x}}{S_{y} \cdot S_{z}}$$ . We derive $$C_{2} q_{y}(2 q_{z}-1) ≤2 C_{1} \cdot q_{x}<C_{2} q_{y}(2 q_{z}+ 1)$$. Similarly, square root can be transformed into one range relation. For exponentiation operations, we prepare a lookup table containing all possible evaluations of the exponentiation result. Then, each exponentiation operation can be verified through a single query to the lookup table. The range relations and lookup queries above are proved with the state-of-theart Lasso [53] lookup protocol. For arithmetic relations, we compose them into an arithmetic circuit and prove them with the ML-friendly GKR protocol introduced in Section 2.2.

以除法为例。量化后的x和y进行除法运算的结果为$$z=round(\frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}})$$，其中$$C_{1}$$ 和 $$C_{2}$$为整数，且满足$$\frac{C_{1}}{C_{2}} ≈\frac{S_{x}}{S_{y} \cdot S_{z}}$$。我们推导得出约束关系：$$C_{2} q_{y}(2 q_{z}-1) ≤2 C_{1} \cdot q_{x}<C_{2} q_{y}(2 q_{z}+ 1)$$。同理，平方根运算也可转化为一个范围关系。对于指数运算，我们预先构建一个查找表，其中包含指数运算所有可能的结果；之后，每次指数运算都可通过对该查找表的单次查询完成验证。上述范围关系和查找查询通过当前最先进的 Lasso [53] 查找协议进行证明；对于算术关系，我们将其整合为算术电路，并采用 2.2 节介绍的机器学习友好型 GKR 协议完成证明。

Now we are ready to prove each LLM layer using the previously designed building blocks. To further maximize the prover efficiency, we introduce optimization methods at both the constraint and circuit levels.

如今，借助前文设计的基础组件，我们已能够为大型语言模型（LLM）的每一层提供证明。为进一步最大化证明者效率，我们从约束层和电路层两个维度引入了优化方法。

Constraint fusion. Our first optimization idea is to merge adjacent rounding constraints to reduce the number of range relations to be proved. We discovered that proving range relations is the bottleneck in our system, as it is more costly than proving arithmetic relations. To address this issue, we combine computations across adjacent rounding constraints before rounding. Under appropriate conditions, merging these constraints reduces proving overhead by saving range relations to prove introduced by rounding. We developed rules to automatically determine the optimal merging strategies for different LLM layers.

约束融合（Constraint Fusion） 我们的首个优化思路是合并相邻的取整约束（rounding constraints），以减少需证明的范围关系（range relations）数量。我们发现，范围关系的证明是系统的性能瓶颈 —— 其计算成本高于算术关系（arithmetic relations）的证明。为解决这一问题，我们在执行取整操作前，先将相邻取整约束对应的计算过程进行合并。在合适的条件下，这种约束合并可减少取整操作引入的待证明范围关系，从而降低证明开销。我们还制定了相应规则，能够为大型语言模型（LLM）的不同层自动确定最优合并策略。

For example, during the computation of the normalization layer, given an input vector $$x$$ with length $$n$$ , its mean $$\mu=\frac{\sum_{i=1}^{n} x_{i}}{n}$$ and variance $$\sigma=\sqrt{\frac{(\sum_{i=1}^{n}(x_{i}-\mu)^{2})}{n}}$$ . Assume we want to prove σ is correct. [31, 41] proves the following constraints: (1) $$q_{\mu}=round(\frac{\sum_{i=1}^{n} q_{x_{i}}}{n})$$ (2) $$q_{t}=round(\frac{(\sum_{i=1}^{n}(q_{x_{i}}-q_{\mu})^{2})}{n})$$ (3) $$q_{\sigma}= round (\sqrt{q_{t}})$$ . Based on these constraints, their systems can prove $$q_{\sigma}$$ in three range relations.

例如，在归一化层（normalization layer）的计算过程中，给定长度为n的输入向量x，其均值为$$\mu=\frac{\sum_{i=1}^{n} x_{i}}{n}$$，方差为$$\sigma=\sqrt{\frac{(\sum_{i=1}^{n}(x_{i}-\mu)^{2})}{n}}$$。假设我们要证明方差 $$\sigma$$ 的计算正确性，文献 [31, 41] 的方案会验证以下三项约束：(1) $$q_{\mu}=round(\frac{\sum_{i=1}^{n} q_{x_{i}}}{n})$$（均值的量化取整约束）；
(2) $$q_{t}=round(\frac{(\sum_{i=1}^{n}(q_{x_{i}}-q_{\mu})^{2})}{n})$$（方差中间量的量化取整约束）；
(3) $$q_{\sigma}= round (\sqrt{q_{t}})$$（方差的量化取整约束）。
基于这些约束，他们的系统需要通过三个范围关系（range relations）才能完成 $$q_{\sigma}$$ 的证明。

However, leveraging the idea of merging adjacent rounding constraints, we can reduce the range relations that need to be proven to one. Specifically, we merge the constraints on $$q_{\mu}$$ and $$q_{t}$$ , and substitute them into the last constraint on $$q_{\sigma}$$ We first turn $$q_{\mu}$$ and $$q_{t}$$ into the analytic form: $$q_{\mu}=\frac{\sum_{i=1}^{n} q_{x_{i}}}{n}$$ and $$q_{t}=\frac{(\sum_{i=1}^{n}(q_{x_{i}}-q_{\mu})^{2})}{n}$$ . By substituting them into $$q_{\sigma}$$ , we have $$q_{\sigma}=round(\sqrt{\frac{(\sum_{i=1}^{n}(q_{x_{i}}-\frac{\sum_{i=1}^{n} q x_{i}}{n})^{2})}{n}},$$ . We eventually derive the following range relation: $$n(2 q_{\sigma}-1)^{2} ≤\sum_{i=1}^{n}(n q_{x_{i}}- \sum_{i=1}^{n} q_{x_{i}})^{2}<n(2 q_{\sigma}+1)^{2}$$

然而，借助合并相邻取整约束的思路，我们可将需证明的范围关系数量减少至一个。具体来说，我们先合并针对$$q_{\mu}$$（量化后均值）和$$q_{t}$$（量化后方差中间量）的约束，再将其代入针对$$q_{\sigma}$$（量化后方差）的最后一项约束中。我们首先将$$q_{\mu}$$和$$q_{t}$$转化为解析形式：$$q_{\mu}=\frac{\sum_{i=1}^{n} q_{x_{i}}}{n}$$（均值解析表达式）和$$q_{t}=\frac{(\sum_{i=1}^{n}(q_{x_{i}}-q_{\mu})^{2})}{n}$$（方差中间量解析表达式）；将这两个表达式代入$$q_{\sigma}$$的约束后，可得$$q_{\sigma}=round\left(\sqrt{\frac{\sum_{i=1}^{n}\left(q_{x_{i}}-\frac{\sum_{i=1}^{n} q_{x_{i}}}{n}\right)^{2}}{n}}\right)$$（修正后完整公式）。最终，我们推导出如下范围关系：
$$n(2 q_{\sigma}-1)^{2} ≤\sum_{i=1}^{n}\left(n q_{x_{i}}- \sum_{i=1}^{n}q_{x_{i}}\right)^{2}<n(2 q_{\sigma}+1)^{2}$$ 。

Circuit squeeze. We observe that our circuit, like existing GKR-based ZKP systems for ML [6,38,40], cannot effectively utilize multi-thread parallelism. This inefficiency comes from two main factors: (1) the small size of each circuit layer and (2) the Fiat-Shamir Transformation [20], which restricts parallelization to be conducted within each layer. As a result, significant time is wasted on synchronization due to the small sizes handled by each sumcheck.

电路压缩（Circuit Squeeze) 我们发现，与现有的基于 GKR 协议的机器学习零知识证明（ZKP for ML）系统 [6,38,40] 类似，我们的电路无法有效利用多线程并行计算。这种低效问题主要源于两个核心因素：
(1) 电路各层的规模较小；
(2) 菲亚特 - 沙米尔变换（Fiat-Shamir Transformation）[20] 限制了并行化仅能在单层内进行。因此，由于每次和检验（sumcheck）处理的规模较小，大量时间被浪费在线程同步上。

Our optimization design stems from the fact that the computation order of the GKR protocol follows the circuit architecture. Thus, we have to reorganize the circuit architecture to improve parallelism opportunity. Our key observation is that due to our advice design, the subcircuits checking different constraints have no topological dependence. We can squeeze different subcircuits into the same set of layers leveraging this topological independence.

我们的优化设计源于一个核心事实：GKR 协议的计算顺序遵循电路架构。因此，我们必须重新组织电路架构，以增加并行计算的可能性。我们的关键发现是：得益于辅助信息（advice）的设计，负责验证不同约束的子电路之间不存在拓扑依赖关系。借助这种拓扑独立性，我们可将多个不同的子电路 “压缩” 到同一组层中。

The remaining challenge is how to squeeze multiple matrix multiplication layers. This challenge arises because matrix multiplications are proven through the protocol in [56] rather than GKR-style sumcheck. To address this, we design a new protocol that simultaneously checks the correctness of multiple matrix multiplications based on sumcheck. Circuit squeezing substantially enhances the performance of the LLM circuit by boosting the utilization of multi-thread parallelism.

剩余的挑战是如何对多个矩阵乘法层进行压缩。这一挑战的产生，是因为矩阵乘法的证明依赖于文献 [56] 中的协议，而非 GKR 风格的和检验（sumcheck）。为解决该问题，我们设计了一种新协议 —— 基于和检验协议，可同时验证多个矩阵乘法的正确性。通过提升多线程并行计算的利用率，电路压缩（Circuit Squeeze）能显著增强大型语言模型（LLM）电路的性能。

4. 大型语言模型（LLM）的高效证明方案

4.1 大型语言模型（LLM）各层的约束条件

Utilizing the quantization scheme introduced in Section 2.1, we derive the constraints for different LLM layers.

我们利用 2.1 节介绍的量化方案，推导得出大型语言模型（LLM）不同层的约束条件。

Matrix multiplication. For matrix a and weight W , the matrix multiplication layer is computed as $$b=a \cdot W$$ . The result matrix b needs to be rescaled to avoid overflow. The constraint is $$q_{b}=round(\frac{S_{a} \cdot S_{W}}{S_{b}} a \cdot W)$$.

矩阵乘法（Matrix Multiplication） 对于矩阵a和权重矩阵W，矩阵乘法层的计算结果为$$b=a \cdot W$$。为避免数值溢出，需对结果矩阵b进行重新缩放。其约束条件为$$q_{b}=round\left(\frac{S_{a} \cdot S_{W}}{S_{b}} \cdot a \cdot W\right)$$（修正后公式：补充矩阵乘法项间的乘号，确保语法完整）。

Attention. The attention layer takes h matrix triples $$(Q_{i}, K_{i}, V_{i})$$ from each head as input and computes: $$P=\underset{i=1, \cdots, h}{Concat}(Softmax(\frac{Q_{i} \cdot K_{i}}{\sqrt{d}}) V_{i})$$ . The computation of each head is data-independent before concatenation; for simplicity, we only write the constraints for a single head, and neglect the subscript for each head. Our constraints are listed as follows: $$q_{C}=round\left(\frac{S_{Q} \cdot S_{K}}{S_{C}} q_{Q} \cdot q_{K}\right)$$ $$q_{E}=round\left(\frac{S_{C}}{S_{E} \sqrt{d}} \cdot q_{C}\right)$$ $$q_{E_{max , i}}=max q_{E_{i j}}, for i=1, \cdots s$$ $$q_{e_{i j}}=exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for i=1, \cdots s, j=1, \cdots, i$$ $$q_{s_{i j}}=round\left(\frac{q_{e_{i j}}}{S_{s} \sum_{j=1}^{i} q_{e_{i j}}}\right), for i=1, \cdots s, j=1, \cdots, i$$ $$q_{P}=round\left(\frac{S_{s} \cdot S_{V}}{S_{P}} q_{s} \cdot q_{V}\right)$$ where $$S_{Q}$$ , $$S_{K}$$ , $$S_{V}$$ , $$S_{C}$$ $$S_{E}$$ , $$S_{S}$$ , $$S_{P}$$ are the scales of $$q_{Q}$$ . $$q_K$$ . $$q_V$$ , $$q_C$$ , $$q_E$$ , $$q_S$$ and $$q_{P}$$ , respectively.

注意力机制（Attention）

注意力层以每个注意力头输出的h组矩阵三元组$$(Q_{i}, K_{i}, V_{i})$$作为输入，计算过程如下：
$$P=\underset{i=1, \cdots, h}{Concat}(Softmax(\frac{Q_{i} \cdot K_{i}}{\sqrt{d}}) V_{i})$$
在执行拼接（Concat）操作前，各注意力头的计算过程相互独立。为简化表述，下文仅给出单个注意力头的约束条件，且省略各变量的注意力头下标。具体约束条件如下: $$q_{C}=round\left(\frac{S_{Q} \cdot S_{K}}{S_{C}} q_{Q} \cdot q_{K}\right)$$ $$q_{E}=round\left(\frac{S_{C}}{S_{E} \sqrt{d}} \cdot q_{C}\right)$$; $$q_{E_{max , i}}=max \{q_{E_{i j}}\};\space for\space i=1, \cdots s$$ $$q_{e_{i j}}=exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\space i=1, \cdots s, j=1, \cdots, i$$ $$q_{s_{i j}}=round\left(\frac{q_{e_{i j}}}{S_{s} \sum_{j=1}^{i} q_{e_{i j}}}\right), for \space i=1, \cdots s, j=1, \cdots, i$$
 $$q_{P}=round\left(\frac{S_{S} \cdot S_{V}}{S_{P}} q_{S} \cdot q_{V}\right)  $$ $$(1)$$
其中，$$S_{Q}$$ , $$S_{K}$$ , $$S_{V}$$ , $$S_{C}$$ $$S_{E}$$ , $$S_{S}$$ , $$S_{P}$$  分别为量化变量$$q_{Q}$$ . $$q_K$$ . $$q_V$$ , $$q_C$$ , $$q_E$$ , $$q_S$$和$$q_{P}$$对应的缩放因子。

GeLU. GeLU is computed as $$G=g \cdot \Phi(g)$$ . Directly proving it in ZKP is very challenging. Multiple approximations have been proposed but are not enough ZKP-friendly. We design a better approximation as $$G=\frac{g+|g|}{2}-\mathbb{1}_{|g|>=th} \cdot g \cdot(a \cdot|g|^{2}+b \cdot|g|+c)$$ . For design details and comparisons, please see Appendix $$C.$$ The constraints corresponding to our approximation are listed as follows: $$\begin{aligned} s & =\mathbb{1}_{\left|q_{g}\right| \geq q_{th }} \\ q_{p} & =round\left(\frac{a S_{g}^{2} q_{g}^{2}+b S_{g}\left|q_{g}\right|+c}{S_{p}}\right) \\ q_{D} & =round\left(S_{p} \cdot q_{g} \cdot q_{p}\right) \\ q_{G} & =\frac{q_{g}+Q_{g}}{2}-s \cdot q_{D} \end{aligned} \\ (2) $$

where $$Q_{g}=|q_{g}|$$ , $$q_{th}$$, $$q_{G}$$ share scale $$S_{g}$$ with $$q_{g}$$ , $$q_{th}= round (th / S_{g})$$

高斯误差线性单元（GeLU） 高斯误差线性单元的计算式为 $$G=g \cdot \Phi(g)$$。在零知识证明（ZKP）中直接对该函数进行证明极具挑战性。目前已有多种近似方案被提出，但这些方案对零知识证明的适配性仍不足。为此，我们设计了一种更优的近似表达式：
$$G=\frac{g+|g|}{2}-\mathbb{1}_{|g|>=th} \cdot g \cdot(a \cdot|g|^{2}+b \cdot|g|+c)$$
关于该近似方案的设计细节与性能对比，详见附录C。对应的约束条件如下：
$$\begin{aligned} s & =\mathbb{1}_{\left|q_{g}\right| \geq q_{th }} \\ q_{p} & =round\left(\frac{a S_{g}^{2} q_{g}^{2}+b S_{g}\left|q_{g}\right|+c}{S_{p}}\right) \\ q_{D} & =round\left(S_{p} \cdot q_{g} \cdot q_{p}\right) \\ q_{G} & =\frac{q_{g}+Q_{g}}{2}-s \cdot q_{D} \end{aligned}$$
其中$$Q_{g}=|q_{g}|$$ , $$q_{th}$$, $$q_{G}$$  与$$q_{g}$$ 共用缩放因子$$S_{g}$$，且$$q_{th}= round (th / S_{g})$$

Normalization. For matrix $$x$$ , the normalization layer is computed as $$y_{i j}=\gamma_{j} \cdot \frac{x_{i j}-\mu_{i}}{\sigma_{i}}+\beta_{j}$$ , where $$\mu_{i}$$ , $$\sigma_{i}$$ is the mean and variance of row $$i$$ of $$x$$. $$\gamma$$, $$\beta$$ are vectors parameterizing the affine transform. The constraints are listed as follows: $$\begin{aligned} q_{\mu_{i}} & =round\left(\sum_{j=1}^{d} q_{x_{i j}} / d\right) \\ q_{t_{i}} & =round\left(\sum_{j=1}^{d}\left(q_{x_{i j}}-q_{\mu_{i}}\right)^{2} / d\right) \\ q_{\sigma_{i}} & =round\left(\sqrt{q_{t_{i}}}\right) \\ q_{s_{i}} & =round\left(\frac{q_{x_{i j}}-q_{\mu_{i}}}{S_{s} \cdot q_{\sigma_{i}}}\right) \\ q_{y_{i j}} & =round\left(\frac{S_{s} S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot q_{s_{i}}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned} \\ (3)$$ where $$\mu$$ $$\sigma$$ share scale $$S_{x}$$ with $$q_{x}$$ . $$\beta$$ share scale $$S_{\gamma}$$ with $$\gamma$$

归一化层（Normalization） 对于矩阵x，归一化层的计算式为$$y_{i j}=\gamma_{j} \cdot \frac{x_{i j}-\mu_{i}}{\sigma_{i}}+\beta_{j}$$

其中$$\mu_{i}$$ , $$\sigma_{i}$$ 分别为矩阵x第i行的均值与方差；$$\gamma$$. $$\beta$$是用于实现仿射变换的参数向量。对应的约束条件如下：

$$\begin{aligned} q_{\mu_{i}} & =round\left(\sum_{j=1}^{d} q_{x_{i j}} / d\right) \\ q_{t_{i}} & =round\left(\sum_{j=1}^{d}\left(q_{x_{i j}}-q_{\mu_{i}}\right)^{2} / d\right) \\ q_{\sigma_{i}} & =round\left(\sqrt{q_{t_{i}}}\right) \\ q_{s_{i}} & =round\left(\frac{q_{x_{i j}}-q_{\mu_{i}}}{S_{s} \cdot q_{\sigma_{i}}}\right) \\ q_{y_{i j}} & =round\left(\frac{S_{s} S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot q_{s_{i}}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned}$$
式中，$$\mu$$ $$\sigma$$ 与量化变量$$q_{x}$$共用缩放因子$$S_{x}$$；$$\beta$$与$$\gamma$$共用缩放因子$$S_{\gamma}$$。

Due to the similarity in computational workflows, the constraints proposed in the concurrent work by Lu et al. [41] share some similarities with ours. The key distinction lies in our novel zk-friendly approximation for GeLU, referred to as z-GeLU, detailed in Appendix C. In contrast, Lu et al. [41] adopt the approximation from I-BERT [36] directly.

由于计算流程存在相似性，卢等人（Lu et al.）在同期研究工作 [41] 中提出的约束条件与我们的方案存在部分共通之处。两者的核心区别在于，我们针对高斯误差线性单元（GeLU）设计了一种全新的零知识证明友好型近似方法（命名为 z-GeLU），相关细节详见附录 C。相比之下，卢等人的研究 [41] 则直接沿用了 I-BERT 模型 [36] 所采用的近似方案。

4.2 线性层的高效证明方案

After deriving the LLM constraints, we now consider how to efficiently prove them. We first consider linear layers since they account for the majority of computation in plain-text LLM inference. We integrate the dedicated protocol for matrix multiplication in [56] into the ML-friendly GKR framework in a manner identical to that of [40]. Although the protocol achieves optimal prover time in theory, we identify significant opportunities to improve its concrete efficiency.

在推导得出大型语言模型（LLM）的约束条件后，我们接下来探讨如何对这些约束进行高效证明。我们优先研究线性层，因为线性层的计算量在明文大型语言模型推理过程中占主导地位。我们采用与文献 [40] 完全一致的方式，将文献 [56] 中针对矩阵乘法设计的专用协议整合至机器学习友好型 GKR 框架中。尽管该协议在理论上实现了最优的证明者耗时，但我们发现其实际执行效率仍有较大的提升空间。

4.2.1 文献 [56] 经典实现方案的分析

The protocol of [56] is as follows: Denote the two input matrices as A , B , and the output matrix as C . Assume A , B , C have original shapes $$n ×m$$ $$m ×k$$ $$n ×k$$ , respectively. Due to requirements of sumcheck, these matrices are all padded to powers of 2 in both width and height. [56]’s protocol uses the sumcheck protocol to reduce the claim on $$\tilde{C}(z)$$ to claims on $$\tilde{A}(\cdot)$$ , $$\tilde{B}(\cdot)$$ . $$z$$ is a random point chosen by the verifier. Denote $$a \| b$$ as the concatenation of vectors a and b . Let $$z=r \| r'$$ where $$r \in \mathbb{F}^{\lceil log n\rceil}$$ , $$r' \in \mathbb{F}^{\lceil log k\rceil}$$ . By the property of matrix multiplication, we have $$\tilde{C}(r \| r')=\sum_{c \in{0,1}^{[log m]}} \tilde{A}(r \| c) \tilde{B}(c \| r')$$ .

文献 [56] 提出的协议流程如下：设两个输入矩阵分别为A、B，输出矩阵为C。假定A、B、C的初始维度分别为$$n \times m$$、$$m \times k$$、$$n \times k$$。受和检验（sumcheck）协议的要求限制，这些矩阵的高和宽均需填充至 2 的整数次幂。文献 [56] 的协议借助和检验协议，将关于$$\tilde{C}(z)$$的证明目标，简化为关于$$\tilde{A}(\cdot)$$与$$\tilde{B}(\cdot)$$的证明目标。其中，z是由验证者选取的随机点。符号$$a \| b$$表示向量a与向量b的拼接操作。令$$z=r \| r'$$，其中$$r \in \mathbb{F}^{\lceil\log n\rceil}$$，$$r' \in \mathbb{F}^{\lceil\log k\rceil}$$。根据矩阵乘法的运算性质，可得$$\tilde{C}(r \| r')=\sum_{c \in\{0,1\}^{[\log m]}} \tilde{A}(r \| c) \tilde{B}(c \| r')$$。

Before running the sumcheck protocol on this equation, the prover first computes the bookkeeping tables: $$\tilde{A}(r \| c)$$ and $$\tilde{B}(c|| r')$$ for all $$c \in{0,1}^{\lceil log m\rceil}$$ . Existing methods [40, 56] leverage the following equation to iteratively compute $$\tilde{A} (r \| c): \tilde{A}(r_{1}, \cdots, r_{i}, b_{i+1}, \cdots, b_{\lceil log n\rceil} \| c) = (1 −r_i) \tilde{A}(r_1,··· ,r_{i−1},0,b_{i+1},··· ,b_{\lceil log n\rceil}\| c)$$ $$+r_i \tilde{A}(r_{1}, \cdots, r_{i-1}, 1, b_{i+1}, \cdots, b_{\lceil log n\rceil} \| c)$$ . This is identical to the "memorization" method in [58] to evaluate multilinear extension. The method’s computation cost for each $$c$$ is $$2 \cdot(2^{\lceil log n\rceil-1}+\cdots+1) \approx 2^{\lceil log n\rceil+1}$$ field multiplications and $$2^{\lceil log n\rceil}$$ field additions. Therefore, the total cost for computing $$\tilde{A}(r \| \cdot)$$ is $$2^{\lceil log n\rceil+\lceil log m\rceil+1}$$ field multiplications and $$2^{\lceil log n\rceil+\lceil log m\rceil}$$ field additions.

在对该等式执行和检验协议之前，证明者需先计算簿记表（bookkeeping tables）：针对所有$$c \in\{0,1\}^{\lceil\log m\rceil}$$，预先计算$$\tilde{A}(r \| c)$$与$$\tilde{B}(c\| r')$$的值。现有方法 [40, 56] 借助如下等式迭代计算$$\tilde{A}(r \| c)$$：

$$\tilde{A}(r_{1}, \cdots, r_{i}, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c) = (1 -r_i) \tilde{A}(r_1,\cdots ,r_{i-1},0,b_{i+1},\cdots, b_{\lceil \log n\rceil}\| c)$$ $$+r_i \tilde{A}(r_{1}, \cdots, r_{i-1}, 1, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c)$$

该方法与文献 [58] 中用于计算多线性扩展（multilinear extension）的 “记忆法”（memorization method）完全一致。对于单个$$c$$，此方法的计算开销为$$2 \cdot(2^{\lceil \log n\rceil-1}+\cdots+1) \approx 2^{\lceil \log n\rceil+1}$$次有限域乘法，以及$$2^{\lceil \log n\rceil}$$次有限域加法。因此，计算$$\tilde{A}(r \| \cdot)$$的总开销为$$2^{\lceil \log n\rceil+\lceil \log m\rceil+1}$$次有限域乘法，以及$$2^{\lceil \log n\rceil+\lceil \log m\rceil}$$次有限域加法。

4.2.2 基于分组与矩阵元素特性的优化方案

Next, we will introduce our efficient algorithm for computing the bookkeeping table.

接下来，我们将介绍一种用于计算簿记表的高效算法。

Efficient computation by grouping. By the definition of multi-linear extension, we have $$\tilde{A}(r \| c)=$$ $$\sum_{b \in{0,1}^{[log n]}} \tilde{e q}(r, b) \tilde{A}(b \| c)$$ . Without loss of generality, assume $$\lceil log n\rceil$$ is even. Let $$r=x\|y, b=L\| R,$$ where $$x, y, L, R \in \mathbb{F}^{\frac{[log n]}{2}}$$ . We observe that $$\tilde{e q}(\cdot)$$ : $$\tilde{e q}(r, b)=\tilde{e q}(x, L) \cdot \tilde{e q}(y, R)$$ Leveraging this property, we have: $$\tilde{A}(r | | c)=\sum_{L \in\{0,1\}^{\frac{\left[log n\right]}{2}}} \tilde{e q}(x, L) \cdot\left(\sum_{R \in\{0,1\}^{\frac{[log n]}{2}}} \tilde{e q}(y, R) \cdot \tilde{A}(L\| R\| c)\right)$$

基于分组的高效计算方法 根据多线性扩展的定义，可得
$$\tilde{A}(r \| c)=\sum_{b \in\{0,1\}^{\lceil\log n\rceil}} \tilde{eq}(r, b) \cdot \tilde{A}(b \| c)$$
不失一般性，假定$$\lceil\log n\rceil$$为偶数。令$$r=x\|y$$、$$b=L\| R$$，其中$$x,y,L,R \in \mathbb{F}^{\frac{\lceil\log n\rceil}{2}}$$。
我们发现等价检验函数$$\tilde{eq}(\cdot)$$满足如下性质：
$$\tilde{eq}(r, b)=\tilde{eq}(x, L) \cdot \tilde{eq}(y, R)$$
借助这一性质，可推导得到：
$$\tilde{A}(r \| c)=\sum_{L \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(x, L) \cdot\left(\sum_{R \in\{0,1\}^{\frac{\lceil\log n\rceil}{2}}} \tilde{eq}(y, R) \cdot \tilde{A}(L\| R\| c)\right) (4)$$


Computing using the above equation is more efficient. The procedure is as follows: All $$\tilde{e q}(x, \cdot)$$ and $$\tilde{e q}(y, \cdot)$$ are precomputed once in $$O(2^{\frac{\lceil log n\rceil}{2}})$$ field operations. Imagine there are $$2^{\frac{[log n]}{2}}$$ groups represented by different $$L$$ . Computing Equation 4 could be viewed as conducting a dot product between $$\tilde{e q}(y, \cdot)$$ and $$\tilde{A}(L, \cdot, \| c)$$ in each group; then the result of the dot product in each group forms a vector; at last this vector performs a dot product with $$\tilde{e q}(x, \cdot)$$ to obtain $$\tilde{A}(r \| c)$$ . An intuitive example can be found in Figure 2.

采用上述公式进行计算的效率更高，具体流程如下：
预先一次性计算出所有$$\tilde{eq}(x, \cdot)$$与$$\tilde{eq}(y, \cdot)$$的值，对应的有限域运算复杂度为$$O(2^{\frac{\lceil\log n\rceil}{2}})$$。
我们可将不同的L视为$$2^{\frac{\lceil\log n\rceil}{2}}$$个分组的标识。式 (4) 的计算过程可拆解为三步：第一步，在每个分组内，对$$\tilde{eq}(y, \cdot)$$与$$\tilde{A}(L, \cdot \| c)$$执行点积运算；第二步，将各分组的点积结果整合为一个向量；第三步，将该向量与$$\tilde{eq}(x, \cdot)$$再次执行点积运算，即可得到$$\tilde{A}(r \| c)$$。相关直观示例可参见图 2。

[图片]


Skipping computation by leveraging sparsity.  The benefit of leveraging grouping is that we can efficiently exploit the properties of matrix A , since the elements of A are directly used in each inner dot product. Specifically, during the computation of each inner dot product, we can skip over elements in A that are zeros, thereby reducing the number of field operations required by our method. This opportunity arises because matrix A is padded with many zero elements to satisfy the requirement of sumcheck.

基于稀疏性的计算跳过策略 分组优化的一大优势在于，我们能够高效利用矩阵A的自身特性 —— 这是因为矩阵A的元素会直接参与每一轮的内层点积运算。具体而言，在计算每个内层点积时，我们可以跳过矩阵A中的零元素，从而减少方法所需的有限域运算次数。这一优化契机的产生，源于矩阵A为满足和检验协议的要求，被填充了大量零元素。

Saving field multiplication by precomputing.  We also observe another important property of matrix A is that elements in A are all quantized numbers. This means that all of their value satisfy $$\in[0,2^{Q}]$$ , where $$2^{Q}<<|\mathbb{F}|$$ . Thus, the multiplication between each $$\tilde{e q}(y, \cdot)$$ and different $$\tilde{A}(b \| c)$$ only obtains at most $$2^{Q}+1$$ different results. Furthermore, these possible results are $${0,1, \cdots, 2^{Q}}$$ times of $$\tilde{e q}(y, b_{\frac{\lceil log n\rceil}{2}+1} \cdots b_{\lceil log n\rceil})$$ We can efficiently derive all these results by only performing simple field additions on $$\tilde{e q}(y, b_{\frac{\lceil log n\rceil}{2}+1} \cdots b_{\lceil log n\rceil})$$ .

 基于预计算的有限域乘法优化策略 我们还发现矩阵A的另一项重要特性：其所有元素均为量化数值。这意味着这些元素的取值均满足$$\in[0,2^{Q}]$$，其中$$2^{Q} \ll |\mathbb{F}|$$。因此，任意$$\tilde{eq}(y, \cdot)$$与不同$$\tilde{A}(b \| c)$$的乘积结果，最多仅会产生$$2^{Q}+1$$种不同取值。进一步而言，这些可能的结果均为$$\tilde{eq}(y, b_{\frac{\lceil\log n\rceil}{2}+1} \cdots b_{\lceil\log n\rceil})$$的$$\{0,1,\cdots,2^{Q}\}$$倍。我们只需对$$\tilde{eq}(y, b_{\frac{\lceil\log n\rceil}{2}+1} \cdots b_{\lceil\log n\rceil})$$执行简单的有限域加法运算，即可高效推导出所有上述结果。

Cost analysis. The full algorithm for computing the bookkeeping table for matrix A is shown in Algorithm 1. The two bottlenecks in our computation is precomputing the field multiplication results in line 10 and performing the inner dot product based on precomputed results in line 18. These two parts each correspond to $$2^{\left\lceil\frac{log n}{2}\right\rceil+Q}$$ field additions and $$n \cdot m$$ field additions. Our optimizations can significantly mitigate computation overhead compared with existing implementation [56]. Take computing the bookkeeping table of the matrix of shape 3072 × 768 in the GPT-2 feedforward layer as an example. Based on previous analysis, the classical method costs $$8.4 ×10^{6}$$ field multiplications and $$4.2 ×10^{6}$$ field additions. Substituting $$Q=16$$ , Our optimized method costs $$n \cdot m+2^{\frac{\lceil log n\rceil}{2}+Q} \approx 4.5 ×10^{6}$$ field additions. Assume one field multiplication is 5 times cost of one field addition. Our method is 10.2× more efficient than the classical method. The optimization techniques presented in our work could also be used to accelerate the evaluation of multi-linear extensions under other scenarios in ZKP.

 开销分析 计算矩阵A对应的簿记表的完整算法如算法 1所示。本算法的两个计算瓶颈分别为：第 10 行的有限域乘法结果预计算，以及第 18 行基于预计算结果执行的内层点积运算。这两部分的计算开销分别对应$$2^{\left\lceil\frac{\log n}{2}\right\rceil+Q}$$次有限域加法，以及$$n \cdot m$$次有限域加法。与现有实现方案 [56] 相比，我们的优化策略能够显著降低计算开销。以计算 GPT-2 前馈层中尺寸为$$3072 \times 768$$的矩阵的簿记表为例：根据前文分析，经典方法的计算开销为$$8.4 \times 10^{6}$$次有限域乘法与$$4.2 \times 10^{6}$$次有限域加法；当取$$Q=16$$时，我们的优化方法仅需$$n \cdot m+2^{\frac{\lceil\log n\rceil}{2}+Q} \approx 4.5 \times 10^{6}$$次有限域加法。假设单次有限域乘法的开销为单次有限域加法的 5 倍，则我们的方法相比经典方法的效率提升可达10.2 倍。本文提出的优化技术同样可用于加速零知识证明（ZKP）其他应用场景下的多线性扩展求值过程。

4.3 非线性层的高效证明方案

Proving non-linear layers in the LLM also poses a significant challenge. The challenge comes from these layers invoking ZKP-unfriendly operations such as division, square root, and exponentiation. Existing approaches either simulate these operations in the circuit—using binary decomposition and floating-point emulation [40,61] or proving numerical iterations [17,31]. These approaches all incur a large number of relations to prove and significant overhead. For example, [61] requires thousands of relations to prove division and exponentiation operations.

在大型语言模型（LLM）中对非线性层进行零知识证明同样是一项极具挑战性的任务。该挑战源于非线性层会引入除法、平方根、幂运算等零知识证明不友好型操作。现有解决方案主要分为两类：一类是在电路中对这类操作进行模拟 —— 具体手段包括二进制分解与浮点仿真 [40,61]；另一类则是通过证明数值迭代过程来完成验证 [17,31]。这两类方法均需构造大量待证明约束关系，因此会产生显著的计算开销。例如，文献 [61] 仅为实现除法与幂运算的证明，就需要构建数千个约束关系。

Recent advances in ZKP systems [4,26] leverage advice to efficiently prove non-arithmetic operations. [4] proves ZKPunfriendly bitwise operations like XOR by taking the result as advice and querying it in the lookup table. This is much cheaper than simulating XOR in a binary circuit. Inspired by these works, we propose using the computation result of division, square root, and exponentiation as advice and check the correctness of the computation. This is much cheaper than simulating the computation in arithmetic relations.

零知识证明（ZKP）系统的近期研究进展 [4,26] 借助辅助信息，实现了对非算术运算的高效证明。文献 [4] 在处理异或（XOR）这类零知识证明不友好型位运算时，将运算结果作为辅助信息，并在查找表中进行查询验证，这种方式的开销远低于在二进制电路中对异或运算进行模拟的方案。受上述研究的启发，我们提出一种优化思路：将除法、平方根与幂运算的计算结果作为辅助信息，再对运算的正确性进行验证。相比在算术约束关系中对这类运算进行模拟的传统方法，本方案的开销显著更低。

For the division operation $$z=\frac{x}{y}$$ , the actual constraint is $$q_{z}=round(\frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}})$$ . We approximate $$\frac{S_{x}}{S_{y}\cdot S_{z}}$$ using $$\frac{C_{1}}{C_{2}}$$ . $$C_{1}$$ and $$C_{2}$$ are integers. $$C_{1}$$ , $$C_{2}$$ are obtained by searching in an interval $$[1,2^{Q}]$$ and finding the nearest fraction to $$\frac{S_{x}}{S_{y} \cdot S_{z}}$$ By the property of rounding, we have $$q_{z}-\frac{1}{2} ≤\frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}}<$$ $$q_{z}+\frac{1}{2}$$. Thus, $$C_{2} q_{y}(2 q_{z}-1) ≤2 C_{1} \cdot q_{x} ≤C_{2} q_{y}(2 q_{z}+1)-1$$ . Similarly, we can convert proving square root operation $$q_{y}=round(\sqrt{q_{x}})$$ into a range relation: $$(2 q_{y}-1)^{2} ≤4 q_{x} \leq$$ $$(2 q_{y}+1)^{2}-1$$ . Therefore, for division and square root operations, we can transform checking their correctness into a single range relation. For proving exponentiation operations, we construct a lookup table containing pairs of input and output $$(q_{t}, round(\frac{e^{S_{t} \cdot q_{t}}}{S_{z}}))$$ . Exponentiation operation $$q_{z}=round(\frac{e^{S_{t} \cdot q_{t}}}{S_{z}})$$ can be proved by querying $$(q_{t}, q_{z})$$ in this table, checking whether the pair belongs to the table. By leveraging the Lasso lookup protocol, we can efficiently prove these non-arithmetic relations. Experiment results show that our designs save the time cost of proving non-linear layers by several orders.

对于除法运算 $$z=\frac{x}{y}$$，其实际约束关系为 $$q_{z}=\text{round}\left(\frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}}\right)$$。我们采用 $$\frac{C_{1}}{C_{2}}$$ 对 $$\frac{S_{x}}{S_{y}\cdot S_{z}}$$ 进行近似估计，其中 $$C_1$$ 和 $$C_2$$ 均为整数。这两个整数的取值是通过在区间 $$[1,2^{Q}]$$ 内进行搜索，找到与 $$\frac{S_{x}}{S_{y} \cdot S_{z}}$$ 最接近的分数而确定的。根据四舍五入运算的性质，可得不等式：$$q_{z}-\frac{1}{2} \le \frac{C_{1}}{C_{2}} \cdot \frac{q_{x}}{q_{y}} < q_{z}+\frac{1}{2}$$。对该不等式进行整理后可推导出：$$C_{2} q_{y}(2 q_{z}-1) \le 2 C_{1} \cdot q_{x} \le C_{2} q_{y}(2 q_{z}+1)-1$$ 同理，我们可将平方根运算的证明目标 $$q_{y}=\text{round}(\sqrt{q_{x}})$$ 转化为如下范围约束关系：$$(2 q_{y}-1)^{2} \le 4 q_{x} \le (2 q_{y}+1)^{2}-1$$ 因此，对于除法与平方根运算，我们均可将其正确性验证问题转化为单一的范围约束关系。针对幂运算的证明任务，我们预先构造一个包含输入输出对 $$\left(q_{t}, \text{round}\left(\frac{e^{S_{t} \cdot q_{t}}}{S_{z}}\right)\right)$$ 的查找表。对于幂运算 $$q_{z}=\text{round}\left(\frac{e^{S_{t} \cdot q_{t}}}{S_{z}}\right)$$，只需在该查找表中查询输入输出对 $$(q_{t}, q_{z})$$，验证该数对是否存在于表中，即可完成证明。借助Lasso 查找协议，我们能够高效证明这类非算术约束关系。实验结果表明，我们提出的方案将非线性层的证明耗时降低了数个数量级。

Proving non-linear layers in the LLM also involves proving some arithmetic relations. We assemble these relations into an arithmetic circuit and then prove the circuit using the MLfriendly GKR protocol.

在大型语言模型（LLM）中对非线性层进行零知识证明，同样需要对部分算术约束关系进行验证。我们将这些约束关系整合为一个算术电路，随后采用机器学习友好型 GKR 协议完成对该电路的证明。

4.4 方案整合与系统实现

With the building blocks presented in the previous sections, we construct a ZKP protocol for LLM. The values in the LLM circuit’s input layer consist of public input and secret witnesses. Following previous works [41,55], our LLM circuit takes the input embedding matrix as public input. The witness includes model weight, intermediate results obtained by rounding, and queries to every lookup table. The prover commits to all witness values. The commitment to weight is done once in preprocessing and reused across all users. The intermediate results and lookup query values depend on user input. Thus, their commitment are computed for each user separately. The verifier runs the Lasso protocol with the prover to check whether the non-arithmetic relations are satisfied. Then, the prover and verifier run the GKR protocol on the arithmetic circuit, checking all the arithmetic relations between the variables. For the specified matrix multiplication layer, it is proven by the dedicated protocol in [56] leveraging our optimized algorithm in Section 4.2. After the GKR protocol, the prover and verifier reduce the claim to the correctness of a claim at the input layer. They open the commitment to the input layer values to determine whether the protocol passes. The compliance of all the relations ensures the correctness of the whole LLM computation. The entire protocol is detailed in Protocol 1 in Appendix A. The proofs of soundness and completeness for the zkGPT protocol are provided in Appendix B. The zero-knowledge property can be incorporated into the protocol by using masking polynomials in a manner similar to that described in [69].

基于前文所提出的各项技术组件，我们构建了一套面向大型语言模型（LLM）的零知识证明（ZKP）协议。该 LLM 电路输入层的数值由公开输入与秘密见证数据两部分构成。参考已有研究工作 [41,55]，我们设计的 LLM 电路的输入内容包含：输入嵌入向量（公开）；witness包括模型权重（量化）、舍入后的中间值，以及对各个查找表的查询请求。证明者需对所有见证数据的值生成承诺。其中，权重参数的承诺可在预处理阶段一次性生成，并供所有用户复用；而中间计算结果与查找表查询值与用户输入强相关，因此需要为每个用户单独生成对应的承诺。验证者与证明者先运行Lasso 协议，验证所有非算术约束关系是否成立；随后，双方在算术电路上执行GKR 协议，校验变量间的所有算术约束关系。针对指定的矩阵乘法层，我们采用文献 [56] 中的专用协议，并结合本文 4.2 节提出的优化算法完成证明。在 GKR 协议执行完毕后，证明者与验证者将证明目标归约至输入层的约束正确性验证，随后对输入层数值的承诺进行解承诺操作，以此判定整个协议是否验证通过。所有约束关系的满足，可确保完整 LLM 计算过程的正确性。该协议的完整流程详见附录 A 中的协议 1；zkGPT 协议的可靠性与完备性证明见附录 B；零知识属性则可借鉴文献 [69] 所述方法，通过引入掩码多项式整合到本协议中。

5. 约束层级优化

In the previous sections we have built a non-interactive ZKP system for LLM. To ensure better applicability in real-world scenarios, we illustrate how we optimize our system at the constraint level in this section.

在前述章节中，我们已构建了一套面向大型语言模型（LLM）的零知识证明（ZKP）协议。为进一步提升系统在实际场景中的适用性，本节将阐述如何在约束层级对该系统进行优化。

Previous works most related to our research [35, 40] introduced a technique to fuse the rescaling division after convolution with the subsequent ReLU constraint, reducing the number of relations to prove. However, they did not analyze constraint fusion opportunities in general cases, limiting the method’s applicability to other NNs.

与本文研究最相关的前期工作 [35, 40] 提出了一种优化技术：将卷积运算后的缩放除法与后续的 ReLU 约束进行融合，以此减少待证明约束关系的数量。然而，这些工作并未分析通用场景下的约束融合契机，导致该方法的适用性被局限于特定神经网络，难以推广至其他网络模型。

5.1 约束层级的优化契机

In Section 4.1, we derive the constraints for each LLM layer. Rounding is incorporated in these constraints to ensure that intermediate results remain within the integer domain. However, the mapping of LLM layers to constraint sets is not unique; different approximations can lead to multiple sets of constraints, each with varying proving costs. These costs are largely influenced by the number of roundings, as rounding introduces range relations to prove, which are more computationally expensive than proving arithmetic relations.

在 4.1 节中，我们推导了大型语言模型（LLM）各层对应的约束关系。为确保中间计算结果始终处于整数域内，我们在这些约束中纳入了取整操作。但需注意的是，从 LLM 网络层到约束集合的映射关系并非唯一；采用不同的近似策略，可得到多组约束集合，且每组约束集合对应的证明开销各不相同。此类开销在很大程度上受取整操作次数的影响 —— 原因在于取整操作会引入待证明的范围约束关系，而这类约束关系的计算开销要高于算术约束关系的证明开销。

Constraint fusion draws inspiration from operator fusion [11,46], a well-known method for accelerating NN executions. The core idea of constraint fusion is to consolidate various constraints into a more concise structure. In particular, the approach involves merging computations within two adjacent rounding operations, resulting in one merged rounding constraint, thereby decreasing the overhead of proving range relations.

约束融合的设计灵感源于算子融合 [11,46]—— 这是一种在神经网络执行加速领域被广泛应用的经典方法。约束融合的核心思想是将各类分散的约束关系整合为更简洁的结构。具体而言，该方法会合并两次相邻取整操作之间的计算过程，最终生成一个合并后的取整约束，从而降低范围约束关系的证明开销。

However, assessing the benefits of merging constraints is challenging. Some merges can reduce the number of roundings at free cost. Some may even significantly increase overhead. Additionally, some merges might not immediately reduce roundings but could pave the way for more effective merges later. The diverse and varying forms of constraints across computations further complicate manual analysis.

然而，评估约束合并所能带来的收益颇具挑战性。部分合并操作可在零额外开销的前提下减少取整操作次数；另有部分合并操作甚至会显著增加计算开销。此外，还有一些合并操作虽无法立即减少取整次数，却能为后续更高效的合并操作创造条件。不同计算场景下约束的形式多样且各不相同，这进一步加剧了人工分析的复杂度。

5.2 约束合并规则

Constraint classification. To better analyze the benefit of merging constraints inside the constraint, we classify the existing constraints with rounding into several types:
- Type-I: constraints that only contain arithmetic computation (Add: $$q_{y}=q_{x_{1}}+q_{x_{2}}$$ ,Mul: $$q_{y}=q_{x_{1}} * q_{x_{2}}$$ ).
- Type-II: constraints that contain division mixed with arithmetic computation. A typical representation is $$q_{y}=round (\frac{S_{x_{1}} S_{x_{2}}}{S_{y}} q_{x_{1}} q_{x_{2}})$$ (we omit the addition for simplicity).
- Type-III: constraints that contain square root mixed with division and arithmetic computation. The simplified representation is $$y=round(\sqrt{t})$$ , where t is Type-I or TypeII constraint.
- Type-IV: constraints that contain exponentiations.
Type-I and Type-II constraints are used in all LLM layers. Type-III constraint is used in Normalization. Type-IV is employed by softmax function in attention layer.

约束分类 为更精准地分析约束内部合并操作的收益，我们将所有含取整操作的现有约束划分为如下若干类型：
- Ⅰ 类约束：仅包含算术运算的约束（加法：$$q_{y}=q_{x_{1}}+q_{x_{2}}$$；乘法：$$q_{y}=q_{x_{1}} \cdot q_{x_{2}}$$）。
- Ⅱ 类约束：包含除法运算与算术运算混合的约束。其典型表达式为$$q_{y}=\text{round}\left(\frac{S_{x_{1}} S_{x_{2}}}{S_{y}} q_{x_{1}} q_{x_{2}}\right)$$（为简化表述，此处省略加法运算）。
- Ⅲ 类约束：包含平方根运算、除法运算与算术运算混合的约束。其简化表达式为$$y=\text{round}(\sqrt{t})$$，其中 t 为 Ⅰ 类或 Ⅱ 类约束。
- Ⅳ 类约束：包含幂运算的约束。
Ⅰ 类与 Ⅱ 类约束适用于大型语言模型（LLM）的所有网络层。Ⅲ 类约束用于归一化（Normalization）操作。Ⅳ 类约束则由注意力层（attention layer）中的 Softmax 函数所采用。

Table 1 presents all potential constraint merging combinations. A profitable merge results in performance gains by reducing the number of rounding constraints while introducing minimal or no overhead on the arithmetic circuit side. A potentially beneficial merging offers opportunities for improvement, though it may not directly reduce rounding or increase proving costs. An unprofitable merge harms performance as the introduced overhead outweighs the savings from reducing the number of rounding constraints. We perform constraint merging only for profitable or potentially beneficial cases, leaving unprofitable ones untouched. The constraint type may change with fusion, but it remains one of the four fundamental types. In the following, we elaborate on profit analysis of representative combinations in Table 1.

表 1 列出了所有潜在的约束合并组合。收益型合并指通过减少取整约束的数量实现性能提升，同时对算术电路仅引入极低开销甚至无额外开销；潜在收益型合并虽不会直接减少取整操作数量，甚至可能增加证明开销，但可为后续优化创造条件；非收益型合并则会损害性能，其引入的额外开销超过了减少取整约束所节省的成本。我们仅针对收益型或潜在收益型合并场景执行约束合并操作，非收益型合并则不予处理。约束类型可能会随融合操作发生变化，但仍属于上述四种基础类型。下文将详细阐述表 1中典型合并组合的收益分析过程。

表 1：不同类型约束的合并方案 表中展示了约束i与约束j合并的收益属性判定结果，分别标记为收益型（P）、**潜在收益型（PB）与 非收益型（UP）。

[图片]

Merging Type-II with itself is profitable. Merging TypeII constraints reduces the number of range relations to prove, and does not introduce extra overhead on the arithmetic circuit side.

Ⅱ 类约束的自合并属于收益型合并。对 Ⅱ 类约束执行合并操作，不仅能减少待证明的范围约束关系数量，还不会给算术电路带来额外开销。

Merging Type-II with Type-III is profitable. For instance, assume the first constraint is $$q_{y}=round(\frac{C_{x_{1} x_{2}}}{C_{y}} q_{x_{1}} q_{x_{2}})$$ ,where $$C_{x_{1} x_{2}}$$ and $$C_{y}$$ are integers. And the second constraint is $$q_{z}=$$ round $$(\sqrt{q_{y}})$$ . After merging, the rounding constraint derives one range relations forming $$(2 q_{z}-1)^{2} C_{y} ≤4 C_{x_{1} x_{2}} q_{x_{1}} q_{x_{2}} \leq$$ $$(2 q_{z}+1)^{2} C_{y}$$ . Although merging introduces small overhead due to the arithmetic circuit (square), it is minimal compared to the rounding saved.

Ⅱ 类约束与 Ⅲ 类约束的合并属于收益型合并。举例说明：假设第一个约束为 $$q_{y}=\text{round}\left(\frac{C_{x_{1} x_{2}}}{C_{y}} q_{x_{1}} q_{x_{2}}\right)$$，其中 $$C_{x_{1} x_{2}}$$ 与 $$C_{y}$$ 均为整数；第二个约束为 $$q_{z}=\text{round}(\sqrt{q_{y}})$$。合并后，取整约束可转化为如下单一范围约束关系：$$(2 q_{z}-1)^{2} C_{y} \le 4 C_{x_{1} x_{2}} q_{x_{1}} q_{x_{2}} \le (2 q_{z}+1)^{2} C_{y}$$。尽管合并操作会因算术电路中引入平方运算而产生少量额外开销，但相较于节省的取整约束证明成本，这部分开销几乎可以忽略不计。

Merging Type-III with Type-II or Type-III is profitable. Consider the first constraint $$q_{y}=round(\sqrt{q_{x}})$$ and the second constraint $$q_{z}=round(\frac{C_{y y'}}{C_{z} q_{y}} q_{y'})$$ , where $$C_{y y'}$$ and $$C_{z}$$ are integers and $$\frac{C_{y y t}}{C_{z}} \approx\frac{S_{y} S_{y t}}{S_{z}}$$ . The rounding constraint derives to $$(2 q_{z}-1)^{2} C_{z}^{2} q_{x} ≤4 C_{y y'}^{2} q_{y'}^{2} \leq(2 q_{z}+1)^{2} C_{z}^{2} q_{x}$$ . Although extra square computation introduce arithmetic overhead, it is still minimal compared to the rounding saved. Similar with merging Type-III with Type-II, merging Type-III with Type-III is profitable too.

Ⅲ 类约束与 Ⅱ 类约束或 Ⅲ 类约束的合并均属于收益型合并。以如下场景为例：设第一个约束为 $$q_{y}=\text{round}(\sqrt{q_{x}})$$，第二个约束为 $$q_{z}=\text{round}\left(\frac{C_{yy'}}{C_{z} q_{y}} q_{y'}\right)$$，其中 $$C_{yy'}$$ 与 $$C_{z}$$ 均为整数，且满足近似关系 $$\frac{C_{yy'}}{C_{zπ}} \approx \frac{S_{y} S_{y'}}{S_{z}}$$。合并后，取整约束可转化为如下范围约束关系：
$$(2 q_{z}-1)^{2} C_{z}^{2} q_{x} \le 4 C_{yy'}^{2} q_{y'}^{2} \le (2 q_{z}+1)^{2} C_{z}^{2} q_{x}$$
尽管合并操作会因引入平方运算而产生算术开销，但相较于节省的取整约束证明成本，这部分开销仍然微乎其微。与 Ⅲ 类约束和 Ⅱ 类约束的合并情况类似，Ⅲ 类约束之间的自合并同样属于收益型合并。

Merging Type-I with others (except Type-IV) or merging others (except Type-IV) with Type-I is potentially beneficial. It is easy to see that merging Type-I with other constraints does not introduce extra gate or change the rounding constraints since Type-I constraint only contain arithmetic computation. While merging does not directly eliminate ∏rounding, it creates opportunities for further merging with adjacent constraints, potentially reducing overall complexity and overhead.

Ⅰ 类约束与其他类型约束（Ⅳ 类除外）的合并，以及其他类型约束（Ⅳ 类除外）与 Ⅰ 类约束的合并，均属于潜在收益型合并。显而易见，由于 Ⅰ 类约束仅包含算术运算，因此将其与其他类型约束合并时，既不会引入额外的逻辑门，也不会改变原有的取整约束。尽管这类合并操作无法直接减少取整约束的数量，但能够为后续与相邻约束的进一步合并创造条件，进而有望降低整体的计算复杂度与开销。

Merging with Type-IV or Merging Type-IV with others is unprofitable. For the first case, since the query for the lookup table must be an integer, rounding can not be eliminated for this case. For the second case, it prevents reusing the same exponentiation table across different LLM layers, leading to a high commitment cost for multiple extra tables and diluting the final performance.

与 Ⅳ 类约束的合并操作，以及 Ⅳ 类约束与其他类型约束的合并操作，均属于非收益型合并。对于第一种情况（其他约束与 Ⅳ 类约束合并），由于查找表的查询参数必须为整数，因此这类场景下的取整操作无法被消除。对于第二种情况（Ⅳ 类约束与其他约束合并），该操作会导致不同 LLM 网络层无法复用同一幂运算表，进而需要为多个额外的运算表产生高昂的承诺开销，最终造成整体性能的下降。

Sequential merging strategy. Given a group of constraints, we sequentially merge adjacent constraints when the merging is either profitable (P) or potentially beneficial (PB). This merging process is repeated until no further profitable merges are possible. The final set of constraints remains consistent regardless of the merging order.

顺序合并策略 给定一组约束，只要相邻约束的合并属于收益型（P）或潜在收益型（PB），我们就对其执行顺序合并操作。该合并过程会反复进行，直至不存在可继续合并的收益型约束为止。无论采用何种合并顺序，最终得到的约束集合始终保持一致。

Error analysis. Assume we have constraint $$q_{y}= round (F(q_{x}))$$ , $$q_{z}=round(G(q_{y}))$$ , F G are arbitrary real number functions. Denote the merged constraint as $$q_{z'}= round (G(F(q_{x})))$$ . Denote $$p=G(F(q_{x}))$$ . We find that $$| q_{z'}- p|\leq| q_{z}-p |$$ . This is because of, $$q_{z}$$ equals round $$(p)$$ . Thus it is the integer that minimizes $$|q_{z'}-p|$$ . Since $$q_z$$ is also belongs to the integer domain, $$|q_{z'}-p| \leq|q_{z}-p|$$ must hold. This means that constraint fusion never increases the numerical error of quantization. In contrast, it often reduces this error.

误差分析 假设存在约束 $$q_{y}=\text{round}(F(q_{x}))$$ 与 $$q_{z}=\text{round}(G(q_{y}))$$，其中 F、G 为任意实数函数。将合并后的约束记为 $$q_{z'}=\text{round}(G(F(q_{x})))$$，令 $$p=G(F(q_{x}))$$。我们可推导得出不等式：$$|q_{z'}-p| \le |q_{z}-p|$$。 推导依据如下：$$q_{z'}$$ 等价于 $$\text{round}(p)$$，因此 $$q_{z'}$$ 是使 $$|q_{z'}-p|$$ 取最小值的整数。而 $$q_{z}$$ 同样属于整数域，故上述不等式必然成立。这一结论表明：约束融合操作绝不会增大量化的数值误差；相反，它往往能够降低这类误差。

5.3 合并后的优化约束

After conducting sequential merging for each LLM layer, we can get appropriate constraint groups.

对大型语言模型（LLM）的每一层执行顺序合并操作后，即可得到优化后的约束分组。

Attention. After merging $$q_C$$ with $$q_{E}$$ and $$q_{s_{i j}}$$ with $$q P_{i j}$$ , we are able to effectively reduce the number of rounding constraints of attention from $$\frac{3}{2} h s(s+1)+s d$$ to $$\frac{1}{2} h s(s+1)+s d$$ . This reduction results in a nearly 30% decrease in the total number of rounding constraints required compared to the original attention.

注意力层优化 将 $$q_C$$ 与 $$q_{E}$$ 合并、$$q_{s_{ij}}$$ 与 $$qP_{ij}$$ 合并后，我们可将注意力层的取整约束数量，从 $$\frac{3}{2} h s(s+1)+s d$$ 有效降至 $$\frac{1}{2} h s(s+1)+s d$$。相较于原始注意力层方案，该优化使所需的取整约束总数减少了近 30%。

  
$$\begin{aligned} q_{E} & =round\left(\frac{S_{Q} \cdot S_{K}}{S_{E} \sqrt{d}} \cdot q_{Q} \cdot q_{K}\right) \\ q_{E_{max , i}} & =max\ q_{E_{i j}}, for\ i=1, \cdots s \\ q_{e_{i j}} & =exp \left(q_{E_{max , i}}-q_{E_{i j}}\right), for\ i=1, \cdots s, j=1, \cdots, i \\ q_{P_{i j}} & =round\left(\frac{S_{V}\left(q_{e} \cdot q_{V}\right)_{i j}}{S_{P} \sum_{k=1}^{i} q_{e i k}}\right) \end{aligned} \\ (5)$$

GELU After merging $$q_{D}$$ with $$q_{G}$$ , we are able to effectively reduce the number of GeLU rounding constraints from $$2sd$$ to $$s d$$ . This reduction results in a nearly 50% decrease in the total number of rounding constraints required compared to the original GeLU. 

高斯误差线性单元（GELU）层优化 将 $$q_D$$ 与 $$q_G$$ 合并后，我们可将高斯误差线性单元（GELU）层的取整约束数量，从 $$2sd$$ 有效降至 $$sd$$。相较于原始 GELU 层方案，该优化使所需的取整约束总数减少了近 50%。

$$\begin{aligned} s & =\mathbf{1}_{\left|q_{x}\right| \geq q_{th }} \\ q_{g} & =round\left(\frac{q_{x}+Q_{x}}{2}-s \cdot\left(Q_{x}\left(a \cdot S_{x}^{2} q_{x}^{2}+b \cdot S_{x} Q_{x}+c\right)\right)\right) \end{aligned} \\ (6)$$

Normalization. The merging process for Normalization differs slightly from the usual strategy; After merging $$q_{\mu_{i}}$$ with $$q_{t_{i}}$$ and $$q_{s_{i}}$$ , we did not merge $$q_{\sigma_{i}}$$ with $$q_{y_{i j}}$$ to prevent increasing the arithmetic and commitment overhead by a factor of N .As a result, we reduce the number of rounding constraints for normalization from $$3 s+2 s d$$ to $$s+s d$$ . This leads to nearly a 50% decrease in the total number of rounding constraints compared to the original normalization. 

归一化层优化 归一化层的约束合并流程与常规策略略有不同：在将 $$q_{\mu_{i}}$$ 与 $$q_{t_{i}}$$、$$q_{s_{i}}$$ 完成合并后，我们并未将 $$q_{\sigma_{i}}$$ 与 $$q_{y_{ij}}$$ 进行合并 —— 此举是为了避免算术开销与承诺开销增大至原来的N倍。最终，归一化层的取整约束数量从 $$3s+2sd$$ 降至 $$s+sd$$，相较于原始归一化层方案，取整约束总数减少了近 50%。

$$\begin{aligned} & q_{\sigma_{i}}=round\left(\sqrt{\frac{\sum_{j=1}^{d}\left(q_{x_{i j}} \cdot d-\sum_{j=1}^{d} q_{x_{i j}}\right)^{2}}{d^{2}}}\right) \\ & q_{y_{i j}}=round\left(\frac{S_{\gamma}}{S_{y}} \cdot q_{\gamma_{j}} \cdot \frac{q_{x_{i j} \cdot d}-\sum_{j=1}^{d} q_{x_{i j}}}{q_{\sigma_{i}} \cdot d}+\frac{S_{\gamma}}{S_{y}} \cdot q_{\beta_{j}}\right) \end{aligned} \\ (7)$$

For a detailed explanation of the rounding savings effect from constraint fusion, readers are referred to Table 7 in the Appendix.

关于约束融合在减少取整操作方面的效果详解，读者可参见附录中的表 7。

6 电路优化

A persistent challenge in ZKP is maximizing the utilization of computational resources during proof generation. ZKP parallelization [39,62,65] offers a promising solution. However, existing ZKP systems for ML [6,38,40,41,61] fail to fully exploit parallelism. We address this limitation by leveraging the insight that the LLM execution trace is already known during proving. Consequently, proving LLM execution does not need to follow the sequential order of LLM computation.

在零知识证明（ZKP）领域，一个长期存在的挑战是在证明生成阶段最大化计算资源的利用率。零知识证明并行化技术 [39,62,65] 为该问题提供了一种极具前景的解决方案。然而，现有面向机器学习（ML）场景的零知识证明系统 [6,38,40,41,61]，均未能充分挖掘并行计算的潜力。针对这一局限性，我们基于如下核心洞见展开优化：在证明生成过程中，大型语言模型（LLM）的执行轨迹是已知的。因此，对大型语言模型执行过程的证明，无需严格遵循模型自身的计算顺序。

6.1 电路级优化契机

We discover that existing ZKP for ML approaches [6,31,38, 40,41] achieve poor speedup under multi-thread parallelism. For sVOLE-based systems [31,41], high communication overhead undermines the parallelism opportunity. As profiled in emp-zk [12], doubling computational resources yields less than 10% speedup under limited network bandwidth.

我们发现，现有面向机器学习场景的零知识证明方案 [6,31,38,40,41] 在多线程并行模式下的加速效果较差。对于基于 sVOLE 的系统 [31,41] 而言，其高昂的通信开销会严重削弱并行优化的潜力。正如 emp-zk 框架 [12] 的性能分析结果所示：在网络带宽受限的情况下，即使将计算资源翻倍，系统的加速比提升也不足 10%。

Although GKR-based systems [6, 38, 40] do not require network communication, they still suffer from low parallelism utilization. In the GKR protocol, parallelization is conducted within the sumcheck protocol of each layer. Different entries of the bookkeeping table are computed using multithreaded parallelism by leveraging the "distributed sumcheck" paradigm proposed in [65]. The parallelization is limited within the sumcheck of each layer due to the Fiat-Shamir Transformation. Note that NNs typically consist of many layers, each with several constraints. Thus, for proving an NN circuit, the computation required for sumcheck in each layer is relatively small. Consequently, the synchronization process occupies a large proportion of computation time, leading to poor speedup.

尽管基于 GKR 的系统 [6, 38, 40] 无需进行网络通信，但这类系统依然存在并行利用率偏低的问题。在 GKR 协议中，并行化操作需在每层的求和检验（sumcheck）协议内执行。系统会借助文献 [65] 提出的分布式求和检验范式，通过多线程并行的方式，对记账表的不同条目进行计算。然而，受限于菲亚特 - 沙米尔变换（Fiat-Shamir Transformation），并行化的作用范围被严格限定在每层的求和检验流程内。需要注意的是，神经网络（NN）通常由多层网络结构组成，且每层都包含若干约束条件。因此，在对神经网络电路执行证明操作时，每层求和检验所需的计算量相对有限。这就导致同步过程在整体计算耗时中占据了极大的比重，最终造成并行加速效果不佳的结果。

Based on previous observations, our optimization is to squeeze the circuit into a wider and shallower shape. However, circuit squeezing faces the challenge that GKR circuits naturally impose layer-wise dependency. If variable b is computed based on variable a , then b has to be placed in subsequent layers of a . This makes it seem impossible to squeeze the circuit without making large changes to the circuit first.

基于前述分析结论，我们提出的优化方案是将电路压缩为更宽且更浅的结构形态。但电路压缩面临一项挑战：GKR 电路天然存在逐层依赖关系。若变量b的计算过程依赖于变量a，则b必须被部署在a的后续层级中。这就意味着，若不对电路结构进行大幅调整，电路压缩这一操作似乎无从实现。

6.2 基于电路压缩的加速方案

The core idea of circuit squeeze is to break the layer-wise dependency based on commitment. Then, multiple subcircuits are topologically independent and could be squeezed into the same set of layers. Circuit squeezing helps reduce the circuit depth and increase the number of gates per layer, offering much better opportunities for parallelism.

电路压缩的核心思想是基于承诺机制打破电路的逐层依赖关系。如此一来，多个子电路便具备了拓扑独立性，可被整合压缩至同一层级集合中。电路压缩有助于降低电路深度、提升单层级的逻辑门数量，从而为并行计算创造更优的实现条件。

Zero overhead circuit squeeze.  Inspired by the construction of the Plonk [24] proof system, which has no sequential dependency in proving different constraints, we discover that committing intermediate results in the input layer can eliminate the topological dependency in the GKR circuit.

零开销电路压缩 受 Plonk 证明系统 [24] 的构造思路启发 —— 该系统在对不同约束执行证明时不存在顺序依赖关系，我们发现：在输入层对中间结果执行承诺操作，可消除 GKR 电路中的拓扑依赖关系。

Since each subcircuit checks constraints using advice to reduce overhead, no additional commitment effort is required to squeeze these subcircuits. Moreover, as each subcircuit directly takes input from the input layer, they are topologically independent. Leveraging this independence, multiple subcircuits can be combined into a single set of layers, thereby restructuring the circuit into a wider and shallower form.

由于每个子电路均借助辅助信息校验约束以降低开销，因此在对这些子电路执行压缩操作时，无需额外投入承诺开销。此外，鉴于每个子电路的输入均直接来源于输入层，它们具备了拓扑独立性。借助这一独立性，我们可将多个子电路整合至同一层级集合中，进而将电路重构为更宽且更浅的形态。

In general, we can apply circuit squeezing as follows: for each circuit layer that checks the correctness of a rounding constraint, starting from the i-th layer ( $$(i>1)$$ ), we move each gate originally in layer j to the $$(j-i+1)$$-th layer, while maintaining the connections between these gates. For our LLM circuit, since intermediate results are already committed as advice, squeezing incurs zero overhead.

一般而言，我们可按如下方式执行电路压缩操作：对于每一层用于校验取整约束正确性的电路层，从第i层开始（其中$$i>1$$），我们将原本位于第j层的每个逻辑门迁移至第$$(j-i+1)$$层，同时保留这些逻辑门之间的连接关系。针对我们所设计的大型语言模型（LLM）电路，由于中间结果已作为辅助信息完成承诺操作，因此电路压缩过程不会产生任何额外开销。

Circuit squeeze for matrix multiplication. However, the above mentioned technique to merge layers comprised of normal GKR gates is not applicable to matrix multiplication layers. Because these layers are proved using the dedicated protocol [56]. And the protocol in [56] only supports proving one matrix multiplication in each invocation.

面向矩阵乘法的电路压缩方案 然而，上述适用于常规 GKR 逻辑门层级合并的技术，无法直接迁移至矩阵乘法层。原因在于这类层级需通过专用协议 [56] 完成证明，而文献 [56] 提出的协议在单次调用中仅支持对一个矩阵乘法操作的证明。

To solve this problem, we design a new protocol generalizing [56] to support proving multiple matrix multiplication. Assume the circuit layer we consider is layer 1, and the number of matrix multiplications is M . After execution of GKR on previous layers, we have claims $$\tilde{V}_{1}(r_{1})$$ and $$\tilde{V}_{1}(r_{2})$$ .

为解决这一问题，我们设计了一种全新协议 —— 该协议以文献 [56] 为基础进行泛化扩展，支持对多个矩阵乘法操作的证明。假设我们所研究的电路层为第 1 层，且该层包含的矩阵乘法操作数量为M。在对前序层级执行 GKR 协议后，我们可得到声明式结果$$\tilde{V}_{1}(r_{1})$$与$$\tilde{V}_{1}(r_{2})$$。

Inspired by the method in [6] proving multi-channel convolution in sumcheck, we can check multiple matrix multiplications by concatenating the matrices and checking the "batched" matrix multiplication relation using sumcheck. Denote the two matrices involving in the i -th matrix multiplication as $$A_{i}$$ $$B_{i}$$ , the output of the i−th matrix multiplication as $$C_{i}$$ . Assume all $$A_{i}$$ are padded to the same shape, with each dimension to the power of 2. $$B_{i}$$ is padded in the same manner. Denote $$A_{i}$$ has shape $$n ×m$$ , $$B_{i}$$ has shape $$m ×k$$ , $$C_{i}$$ has shape $$n ×k$$ . Assume the number of matrix multiplications M is also padded to the power of 2. Denote the concatenation of $$A_{i}$$ as $$A \in \mathbb{F}^{M ×n ×m}$$ , $$B \in \mathbb{F}^{M ×m ×k}$$ is defined similarly. $$V_{1} \in F^{M ×n ×k}$$ is the flattened form of the concatenation of $$C_{i}$$ . For $$\forall i \in{0,1}^{log M}$$ , $$j \in{0,1}^{log n}$$ , $$p \in{0,1}^{log k}$$ , we have $$V_{1}(i\|j\| p)=\sum_{c \in{0,1}^{log m}} A(i\|j\| c) \cdot B(i\|c\| p) .$$

受文献 [6] 中基于求和检验实现多通道卷积证明这一方法的启发，我们可通过矩阵拼接的方式，利用求和检验对多组矩阵乘法进行联合校验。记第i组矩阵乘法的两个输入矩阵为$$A_{i}$$、$$B_{i}$$，输出矩阵为$$C_{i}$$。我们将所有$$A_{i}$$填充至相同尺寸，且各维度大小均为 2 的幂次；$$B_{i}$$采用相同方式进行填充。假设$$A_{i}$$的尺寸为$$n \times m$$，$$B_{i}$$的尺寸为$$m \times k$$，$$C_{i}$$的尺寸为$$n \times k$$。同时，将矩阵乘法的总组数M也填充为 2 的幂次。记所有$$A_{i}$$拼接后得到的矩阵为$$A \in \mathbb{F}^{M ×n ×m}$$；同理，可定义拼接后的矩阵$$B \in \mathbb{F}^{M ×m ×k}$$。所有$$C_{i}$$拼接后经扁平化处理，得到矩阵$$V_{1} \in \mathbb{F}^{M ×n ×k}$$。对于任意满足$$i \in\{0,1\}^{log M}$$、$$j \in\{0,1\}^{log n}$$、$$p \in\{0,1\}^{log k}$$的下标，均满足如下关系式：$$V_{1}(i\|j\| p)=\sum_{c \in\{0,1\}^{log m}} A(i\|j\| c) \cdot B(i\|c\| p)$$

The above equation is well-suited for proving within the sumcheck protocol. Let $$r_{1}=r'\left\|r_{x}'\right\| r_{y}', r_{2}=r^{\prime \prime}\left\|r_{x}^{\prime \prime}\right\| r_{y}^{\prime \prime}$$ where $$r'$$ , $$r^{\prime \prime} \in \mathbb{F}^{log M}$$ , $$r_{x}', r_{x}^{\prime \prime} \in \mathbb{F}^{log n}$$ , $$r_{y}', r_{y}^{\prime \prime} \in \mathbb{F}^{log k}$$ . We have the following: 

上述等式非常适合在求和检验协议内完成证明过程。令 $$r_{1}=r'\left\|r_{x}'\right\| r_{y}'$$，$$r_{2}=r^{\prime \prime}\left\|r_{x}^{\prime \prime}\right\| r_{y}^{\prime \prime}$$，其中 $$r', r^{\prime \prime} \in \mathbb{F}^{log M}$$，$$r_{x}', r_{x}^{\prime \prime} \in \mathbb{F}^{log n}$$，$$r_{y}', r_{y}^{\prime \prime} \in \mathbb{F}^{log k}$$。由此可得如下关系式：
$$\begin{aligned} & \alpha \cdot \tilde{V}_{1}\left(r_{1}\right)+\beta \cdot \tilde{V}_{1}\left(r_{2}\right) \\ = & \sum_{c \in\{0,1\} log m} \alpha \tilde{A}\left(r'\left\| r_{x}'\right\| c\right) \cdot \tilde{B}\left(r'\| c\| r_{y}'\right)+\beta \tilde{A}\left(r''\left\| r_{x}''\right\| c\right) \cdot \tilde{B}\left(r''\| c\| r_{y}''\right) \\  \end{aligned} \\(8)$$

Running sumcheck on the above equation, we can reduce claims on $$\tilde{V}_{1}(r_{1})$$ and $$\tilde{V}_{1}(r_{2})$$ to $$\tilde{A}(\cdot)$$ and $$\tilde{B}(\cdot)$$ . The remaining challenge is whether we can generalize the efficient method to run the protocol in [56] in Section 4.2 to our new protocol. Essentially, we need to efficiently compute $$\tilde{A}(r'\left\|r_{x}'\right\| c), \tilde{B}(r'\|c\| r_{y}'), \tilde{A}(r^{\prime \prime}\left\|r_{x}^{\prime \prime}\right\| c), \tilde{B}(r^{\prime \prime}\|c\| r_{y}^{\prime \prime})$$ for each $$c \in$$ $${0,1}^{log m}$$ By symmetry, we only need to consider how to efficiently compute $$\tilde{A}(r'|| r_{x}' \| c)$$ . By the property of multi-linear extension, we have $$\tilde{A}(r'\left\|r_{x}'\right\| c)= \sum_{b' \in{0,1}^{log M+log n}} \tilde{e q}(r' \| r_{x}', b') \cdot \tilde{A}(b' \| c)$$

对上述等式执行求和检验后，我们可将关于 $$\tilde{V}_{1}(r_{1})$$ 与 $$\tilde{V}_{1}(r_{2})$$ 的声明，简化为关于 $$\tilde{A}(\cdot)$$ 与 $$\tilde{B}(\cdot)$$ 的声明。目前剩余的挑战在于：能否将 4.2 节中文献 [56] 所提协议的高效实现方法，推广至我们提出的新协议中。本质上，我们需要针对每个 $$c \in \{0,1\}^{log m}$$，高效计算 $$\tilde{A}(r'\|r_{x}'\|c)$$、$$\tilde{B}(r'\|c\|r_{y}')$$、$$\tilde{A}(r''\|r_{x}''\|c)$$ 与 $$\tilde{B}(r''\|c\|r_{y}'')$$ 这四个值。基于对称性原理，我们只需研究如何高效计算 $$\tilde{A}(r'\|r_{x}'\|c)$$ 即可。根据多重线性扩展的性质，可得如下等式：$$\tilde{A}(r'\|r_{x}'\|c)=\sum_{b' \in \{0,1\}^{log M+log n}} \tilde{eq}(r'\|r_{x}',b') \cdot \tilde{A}(b'\|c)$$

The equation above is similar in form to the bookkeeping table used in the matrix multiplication protocol of [56]. Leveraging techniques similar to Algorithm 1 described in Section 4.2, we can compute the above equation efficiently. Due to space constraints, we omit the details.

上述等式的形式，与文献 [56] 矩阵乘法协议中所用的记账表形式相似。借助与 4.2 节所述算法 1类似的技术，我们可高效计算上述等式。限于篇幅，相关细节在此省略。

7. 实验

In this section, we present a comprehensive evaluation of our ZKP framework for LLM.

在本节中，我们将对所提出的面向大型语言模型的零知识证明框架展开全面评估。

7.1 实现

Software. Our work is mainly implemented in C++. Our implementations of sum-check and ML-friendly GKR are based on the open source implementation of zkCNN [40]. We use Hyrax [59] as our polynomial commitment scheme because of its efficient prover time, reasonable proof size, and transparency. The prover time is $$O(N)$$ and the proof size and the verifier time are $$O(\sqrt{N})$$ for a polynomial of size N. We utilize the mcl library* to implement operations on finite field and BN254 elliptic curve adopted in [7,39]. BN254 provides around 100 bits of security.

软件实现 本研究的核心代码主要基于 C++ 语言编写。其中，求和检验与适用于机器学习场景的 GKR 协议的实现，均以开源项目 zkCNN [40] 的代码为基础进行开发。我们选用 Hyrax 协议 [59] 作为多项式承诺方案，原因在于该协议具备高效的证明方计算耗时、适中的证明体积与透明性等优势。对于规模为 N 的多项式，该协议的证明方计算复杂度为 $$O(N)$$，证明体积与验证方计算复杂度均为 $$O(\sqrt{N})$$。此外，我们借助 [](*https://github.com/herumi/mcl)[mcl 库](*https://github.com/herumi/mcl)[](*https://github.com/herumi/mcl) 完成有限域与 BN254 椭圆曲线的相关运算，该椭圆曲线的参数配置参考了文献 [7,39]。BN254 椭圆曲线可提供约 100 比特的安全强度。

Hardware. Our evaluations are performed on a server equipped with an Intel Xeon 6126 2.60GHz 16-Core CPU and 200GB of memory. We leverage 32 thread parallelization by default.

硬件环境 本研究的性能评估实验，均在搭载Intel Xeon 6126 处理器（主频 2.60 GHz，16 核心）与 200 GB 内存的服务器上完成。实验默认启用 32 线程并行计算。

Implementation acceleration. We accelerate the prover’s commitment of the circuit’s input values using multi-thread parallelism and Pippenger algorithm [49]. Each sumcheck involved in the GKR protocol is accelerated by multi-thread parallelism.

实现层加速优化 我们基于多线程并行技术与皮彭杰算法（Pippenger algorithm）[49]，对证明方的电路输入值承诺过程进行加速。此外，GKR 协议中涉及的每一步求和检验操作，均通过多线程并行技术实现加速。

Quantization details.  In our experiments, we use quantization level $$Q=16$$ . This means that all quantized values q belongs to range $$[0,65536]$$. For ensuring value bound, the prover proves that the committed quantized weight lies within the range $$[0,2Q],$$ while the quantized input embedding is public and easy to verify. Rescaling with appropriate scaling factor is performed at each layer to ensure the computation results always fall the range $$[0,2^{Q}]$$ .

量化细节 在本研究的实验中，我们采用的量化等级为 $$Q=16$$。这意味着所有量化后的值 q 均属于区间 $$[0,65536]$$。为保证数值处于限定范围内，证明方需对已承诺的量化权重进行证明，使其取值落在区间 $$[0,2^{Q}]$$ 内；而量化后的输入嵌入为公开数据，可直接进行验证。此外，我们在网络的每一层均采用适配的缩放因子执行重新缩放操作，以确保各层计算结果始终处于区间 $$[0,2^{Q}]$$ 内。

Baselines. In this paper, we compare the performance of our system with existing ZKP systems for LLM [10,31,41,55]. [10] and [41] natively supports multi-thread parallelism thus we directly use their implementation for comparison. The proof system of [55] is purely based on GPU parallelism implemented by CUDA. Thus, we run it on a server with NVIDIA A100 GPU. For the VOLE-based schemes [31,41], we evaluate performance under a standard network environment with 500 Mbps bandwidth.

基准方案 在本研究中，我们将所提系统的性能与现有的面向大型语言模型的零知识证明系统[10,31,41,55] 展开对比。文献 [10] 与 [41] 的方案原生支持多线程并行，因此我们直接采用其开源实现版本进行性能对比。文献 [55] 提出的证明系统完全基于CUDA 实现的 GPU 并行技术，为此我们在搭载 NVIDIA A100 显卡的服务器上运行该系统以完成测试。对于基于 VOLE 的方案 [31,41]，我们在带宽为 500 Mbps 的标准网络环境下对其性能进行评估。

7.2 zkGPT 的性能表现

7.2.1 线性层的性能表现

We first benchmark the performance of our efficient algorithm for accelerating proof of matrix multiplications under single thread. The results can be found in Table 2.

我们首先在单线程环境下，对所提矩阵乘法证明加速算法开展性能基准测试。相关测试结果详见表 2。
[图片]
We can see that our algorithm does achieve very significant optimization effect compared with the original algorithm in [56]. For the case of proving matrix multiplication happening in the GPT-2 feed-forward network, our method achieves an acceleration ratio of 6.8×.

我们可以看出，与文献 [56] 中的原始算法相比，本文所提算法实现了极为显著的优化效果。针对 GPT-2 前馈网络中矩阵乘法的证明场景，我们的方法取得了6.8 倍的加速比。

For a single transformer block in GPT-2, it contains 4 matrix multiplications, each weight matrix has shape 768 × 2304,768 × 768,768 × 3024,3024 × 768, respectively. We also profile the overhead of proving all of these matrix multiplications happening in GPT-2 inference in Table 2. We can see that, proving these multiplications utilizing the classical method in [56] requires about 10 seconds, which is quite considerable compared with our goal of squeezing our prover time of GPT-2 inference into one minute. Leveraging our optimizations, the time cost of proving all multiplications in GPT-2 can be reduced by 6.5×. This highlights the significance of our efficient method for proving matrix multiplications.

对于 GPT-2 中的单个 Transformer 块，其内部包含 4 次矩阵乘法运算，对应的权重矩阵尺寸分别为 $$768 \times 2304$$、$$768 \times 768$$、$$768 \times 3024$$ 与 $$3024 \times 768$$。我们同时在表 2中对 GPT-2 推理过程中所有矩阵乘法证明的开销进行了性能分析。实验结果显示，若采用文献 [56] 中的经典方法，完成这些矩阵乘法的证明需要约 10 秒；而我们的目标是将 GPT-2 推理的证明耗时压缩至 1 分钟内，相比之下该开销十分可观。借助本文提出的优化方案，GPT-2 中所有矩阵乘法的证明耗时可降低 6.5 倍。这一结果充分凸显了我们所提矩阵乘法高效证明方法的重要价值。

7.2.2 整体性能表现

Next, we compare our system with existing ZKP systems for LLM. We also measure the LLM functionality loss caused by quantization. From Table 3, we can see that even under single thread setting and without our optimizations, our system achieves quite impressive performance compared to existing work. Compared with one of the state-of-the-art non-interactive proof schemes ZKML [10] which requires more than 1 hour to generate a proof for GPT-2, our system is 13× more efficient, consuming approximately 5 minutes. The major reason is that our system is based on GKR and avoids the expensive FFT operations in Plonk-based systems. Comparing with state-of-the-art VOLE based scheme [41], though our system’s prover time is a few times longer without multi-thread parallelism and optimizations, our scheme is non-interactive and the proof size is smaller by two orders of magnitude. This reduces the need of heavy communication burden for the verifier, also enabling the proof to be verified by the public.

接下来，我们将所提系统与现有的面向大型语言模型的零知识证明系统展开对比，并对量化操作造成的大型语言模型功能损失进行度量。从表 3的结果可知，即便在单线程配置且未启用本文优化策略的情况下，相较于现有方案，我们的系统依然实现了十分亮眼的性能表现。目前性能领先的非交互式证明方案之一 ZKML[10]，生成一份 GPT-2 证明需要耗费 1 小时以上；而我们的系统效率提升了13 倍，仅需约 5 分钟即可完成证明生成。造成这一差距的主要原因在于，我们的系统基于 GKR 协议构建，规避了基于 Plonk 协议的系统中开销高昂的快速傅里叶变换（FFT）操作。与当前性能领先的基于 VOLE 的方案 [41] 相比，尽管在未启用多线程并行与优化策略时，我们系统的证明方耗时要高出数倍，但本方案具备非交互式的特性，且证明体积缩小了两个数量级。这不仅降低了验证方的通信负载压力，同时也支持证明的公开验证。

[图片]

After applying our proposed optimizations and multi-thread parallelism, the advantage of our system is amplified. Table 3 shows that our fully optimized system is 185× more efficient than the state-of-the-art non-interactive scheme ZKML, and 5.1× more efficient than the state-of-the-art VOLE-based scheme Lu et al [41], while our communication is 23000× more efficient. Note that in MLaaS settings, the verifier normally owns much less computation power.

在应用本文提出的优化策略与多线程并行技术后，我们系统的性能优势得到进一步放大。表 3的结果显示，经完全优化后的系统，相较于当前性能领先的非交互式方案 ZKML，效率提升了185 倍；相较于当前性能领先的基于 VOLE 的方案 Lu 等人 [41]，效率提升了5.1 倍，同时通信效率提升了23000 倍。需要注意的是，在机器学习即服务（MLaaS）的应用场景下，验证方通常仅具备较低的算力水平。

When comparing with zkLLM [55], though our concrete prover performance is 30% slower, we mainly attribute it to different hardware configurations. CPUs generally have inferior parallel computing power compared with GPUs. For the 16 core CPU we use in our experiments, it has 10.2 TFLOPS computing power in total. While for A100 GPU, its computing power is 312 TFLOPS when fully utilized [47], which is 30× stronger. This indicates that our system utilizes computation power in a much more effective way. This roots in multiple reasons (1) zkLLM proves each transformer block sequentially; Due to our circuit squeezing technique, our system has better parallelization opportunity than zkLLM. (2) zkLLM directly adopts the matrix multiplication protocol in [56], while our optimized method consumes much less field operations. (3) zkLLM did not propose techniques to reduce the number of non-arithmetic relations to prove from the constraint level. Thus our system is very likely to outperform them under the same hardware.

与 zkLLM[55] 相比，尽管我们的系统在证明方的实测性能上慢了 30%，但我们认为这一差距主要源于硬件配置的差异。CPU 的并行计算能力通常劣于 GPU：本实验所用的 16 核 CPU，其总算力仅为 10.2 万亿次浮点运算每秒（TFLOPS）；而据文献 [47] 记载，A100 GPU 在满载运行时的算力可达 312 TFLOPS，是前者的30 倍。这一对比恰恰表明，我们的系统对算力的利用效率要高得多。造成这一优势的原因是多方面的：
1. zkLLM 采用串行方式对每个 Transformer 块进行证明；而得益于本文提出的电路压缩技术，我们的系统具备更充分的并行化潜力。
2. zkLLM 直接沿用了文献 [56] 中的矩阵乘法协议，而我们的优化方案大幅减少了有限域运算的开销。
3. zkLLM 并未从约束层面提出减少待证明非算术关系数量的相关技术。
由此可见，若在相同硬件条件下进行测试，我们的系统完全有能力实现对 zkLLM 的性能反超。

We also assess the functional degradation resulting from quantization. Following previous works in quantization [15, 64], we leverage the perplexity (PPL) [34] metric computed on multiple datasets. This metric measures the quality of LLM generated text, lower PPL indicated higher quality. We employ WikiText-2 [45], PTB corpus [43], and LAMBADA dataset [48], which are all commonly used benchmarks in LLM quantization [14, 36, 64]. On the three datasets, we can see that, the increase on PPL are all less than 0.5. This indicates that the LLM functionality loss introduced by our quantization is very small.

我们同时评估了量化操作引发的功能退化程度。借鉴量化领域的已有研究成果 [15, 64]，我们采用 困惑度（PPL） 指标 [34]，并基于多个公开数据集完成该指标的计算。困惑度用于衡量大型语言模型生成文本的质量，其数值越低，代表生成文本的质量越高。实验选用的数据集包括 WikiText-2 [45]、PTB 语料库 [43] 与 LAMBADA 数据集 [48]，这些均是大型语言模型量化研究中常用的基准数据集 [14, 36, 64]。实验结果显示，在这三个数据集上，量化后模型的困惑度增幅均小于 0.5。这表明，我们提出的量化方案给大型语言模型带来的功能损失微乎其微。
[图片]

7.3 不同层级优化策略的效果

We also study the effect of our proposed two optimizations, constraint fusion, circuit compression, respectively.

我们还分别研究了本文提出的两类优化策略 ——约束融合与电路压缩—— 所产生的效果。

From Table 5 we can see the comparison between our fully optimized system and our optimized system only disabling constraint and circuit optimization, respectively. The overall acceleration ratio of constraint optimization is 1.5×, its mainly composed of reducing the lookup procedure runtime by 1.8× and reducing the commitment time on auxiliary inputs by 1.9×. The lookup runtime is reduced due to constraint optimization reduces the number of range relations the system has to check. The commitment time is reduced mainly because the number of committed intermediate rounding results is reduced. For circuit optimization, we can see that for the per-layer sumcheck procedure in GKR protocol, by adopting circuit optimization, we can achieve an acceleration ratio of 1.7× compared with not adopting circuit optimization. Before adopting circuit optimization, the layer-wise sumcheck in GKR protocol is actually quite time consuming. After optimizing this part, the time ratio of GKR layer-wise sumcheck is reduced to 26%.

从表 5中可以看出，本文全优化系统，与分别仅禁用约束优化、电路优化的系统之间的性能对比结果。约束优化带来的整体加速比为1.5 倍，这一效果主要源于两方面：一是将查表过程耗时缩短至原来的 1/1.8，二是将辅助输入的承诺耗时缩短至原来的 1/1.9。查表耗时降低的原因在于，约束优化减少了系统需要验证的范围约束关系数量；而承诺耗时降低则主要是因为需要生成承诺的中间舍入结果数量有所减少。对于电路优化，实验数据显示，在 GKR 协议的逐层求和检验过程中，启用电路优化相比未启用电路优化，实现了1.7 倍的加速。在未采用电路优化前，GKR 协议中的逐层求和检验环节其实十分耗时；对该部分进行优化后，逐层求和检验耗时在整体耗时中的占比降至26%。
[图片]


From Table 3 we can see that, compared with our system without optimization implemented in single thread, further jointly adopting constraint optimization and circuit optimization accelerates the end-to-end performance by 14.7×, unlocking great optimization opportunities aside from trivially accelerating everything by multi-thread parallelism.

从表 3的结果可以看出，相较于单线程运行且未启用任何优化的系统版本，同时采用约束优化与电路优化两种策略可使端到端性能提升14.7 倍。这表明，除了简单依靠多线程并行实现全流程加速外，本研究还挖掘出了巨大的优化潜力。

8. 相关工作

Zero-Knowledge Proof for machine learning. There has been significant research on developing ZKPs for ML. Pioneering work [68] introduced methods to prove decision trees. Subsequent efforts focused on verifying the correctness of CNN executions, as seen in [18], [37], [61] and [35]. To address inefficiencies in previous approaches, zkCNN [40] developed a specialized protocol to prove convolutions. [6] further optimized zkCNN [40].

面向机器学习的零知识证明学术界在 机器学习零知识证明（ZKPs）的相关研究上已取得诸多成果。开创性研究 [68] 率先提出了决策树的证明方法。后续研究则聚焦于卷积神经网络（CNN）执行过程的正确性验证，相关成果可见于文献 [18]、[37]、[61] 与 [35]。为解决此前方案存在的效率瓶颈，zkCNN [40] 设计了一种专用于卷积运算证明的协议。文献 [6] 进一步对 zkCNN [40] 的方案进行了优化。

Recently, there has been a surge in research on building ZKPs for LLMs. ZKML [10] generated proofs for GPT-2 [50] inference, requiring over an hour to generate a proof for GPT2. Concurrently, Hao et al. [31] employed digit decomposition to prove non-linear layers in neural networks. However, their approach does not support end-to-end proof generation for LLMs. Lu et al. [41] proposed optimizations to [31], achieving significantly better performance. Another concurrent work, zkLLM [55], focused on proving the attention layer using digit decomposition. Their system is implemented purely with GPU parallelism. However, it is incompatible with provers lacking advanced GPUs.

近年来，面向大语言模型（LLMs）的零知识证明（ZKPs）构建研究呈现爆发式增长。ZKML [10] 率先实现了 GPT-2 [50] 推理过程的证明生成，但生成一份 GPT-2 的证明需耗时一个多小时。与此同时，郝等人（Hao et al.）[31] 采用数字分解技术对神经网络中的非线性层进行证明，不过该方法并不支持大语言模型的端到端证明生成。卢等人（Lu et al.）[41] 在 [31] 的研究基础上进行了优化，实现了性能的显著提升。另一项同期研究成果 zkLLM [55] 则聚焦于利用数字分解技术对注意力层进行证明，其系统完全基于 GPU 并行技术构建，但这也导致该方案无法适配不具备高性能 GPU 的证明方。

Compared to proving inference, proving training processes is far more challenging. Several studies [1, 25, 54, 60] have explored the ZKP of training various ML models. Current approaches still involve significant overhead.

相较于推理过程的证明，训练过程的证明难度要大得多。已有多项研究 [1, 25, 54, 60] 探索了各类机器学习模型训练过程的零知识证明方案，但目前的相关方法仍存在显著的开销问题。

Proof aggregation. Our constraint merging technique is very different from proof-aggregation techniques like Bulletproofs [8]. They focus on reducing proof size, but cannot reduce the prover’s computation. Our constraint merging technique decreases the prover time.

证明聚合 本文提出的约束合并技术，与防弹协议（Bulletproofs）[8] 这类证明聚合技术存在本质区别。这类证明聚合技术的核心目标是压缩证明体积，但无法降低证明方的计算开销；而约束合并技术能够直接缩短证明耗时。

9 讨论

9.1 不同合并层级的分析

We also explore the impact of different constraint merging levels. (A) No merging, which is the slowest case. (B) Our proposed method. (C) Fastest merging, which is conducting all beneficial mergings to the constraints. (D) Full merging, which is conducting all possible mergings to the constraints. The constraints for level (A) are introduced in Section 4.1, and the constraints for level (B) are introduced in Section 5.3. Our proposed method (B) theoretically achieves nearly ideal performance.

我们同时探究了不同约束合并层级所产生的影响，具体分为以下四类：
（A）无合并：该情形下性能表现最差。
（B）本文所提方法：即我们设计的约束合并策略。
（C）最优效合并：对所有可产生收益的约束执行合并操作。
（D）完全合并：对所有可能合并的约束执行合并操作。
其中，层级（A）对应的约束定义详见4.1 节，层级（B）对应的约束定义详见5.3 节。理论上，本文所提方法（B）可实现近乎理想的性能表现。

Next, we analyze the possible mergings that could be conducted on top of level (B).

接下来，我们分析了在层级（B）的基础上可进一步执行的约束合并操作。

Attention. In Equation 5, merging the computations of $$q_{e_{i j}}$$ and $$q P_{i j}$$ is not feasible.This is because ensuring the correctness of $$q_{P_{i j}}$$ requires lookup queries that must be fully computable within the GKR circuit. Thus, all variables used that cannot be directly arithmetically computed ( $$(q_{e_{i j}})$$ ) has to be checked with additional lookup constraints that cannot be merged. However, merging $$q E_{max. i}$$ and $$q_{e_{i, j}}$$ together is possible. The merged constraint is as follows: 

Attention 在公式 5 中，对 $$q_{e_{ij}}$$ 与 $$qP_{ij}$$ 的计算过程进行合并是不可行的。这是由于验证 $$q_{P_{ij}}$$ 的正确性需要查表查询操作，而这类操作必须能在 GKR 电路中完成完整计算。因此，所有无法通过算术运算直接求解的变量（如 $$q_{e_{ij}}$$），都需要通过额外的查表约束进行验证，且这类约束无法被合并。不过，将 $$qE_{\text{max},i}$$ 与 $$q_{e_{i,j}}$$ 进行合并是可行的。合并后的约束表达式如下：$$q_{e_{i j}}=exp \left(max _{j} q_{E_{i j}}-q_{E_{i j}}\right), for i=1, \cdots s, j=1, \cdots, i \\ (9)$$

Level (D) adopts this merging. However, it introduces an infeasible computational cost. Specifically, checking the computation of $$q_{e_{i, j}}$$ using a lookup table can be modeled as a non-linear function with $$q E_{i}$$ as its input. Based on our quantization, $$q_{E_{i}}$$ is a vector with length 32 each element is 16 bit. Consequently, the total number of possible inputs to this lookup table is $$2^{16 ×32}=2^{512}$$ , resulting in a prohibitively computational cost. Both level (B) and level (C) avoid this merging since such aggressive merging significantly harms performance.

层级（D） 采用了此类合并策略，但同时引入了难以承受的计算开销。具体而言，利用查表操作验证 $$q_{e_{i,j}}$$ 的计算过程，可被建模为一个以 $$qE_i$$ 为输入的非线性函数。基于本文采用的量化方案，$$qE_i$$ 是一个长度为 32 的向量，且向量中每个元素均为 16 比特。由此可得，该查表操作的潜在输入总量为 $$2^{16\times32}=2^{512}$$，这会导致极高的计算开销。正因为这种激进的合并方式会严重损害性能，层级（B）与层级（C） 均未采用该合并策略。

Gelu. GeLU cannot be further merged, this is due to checking Equation 6 requires checking the range relation $$$$2 q_{g}-1 \leq q_{x}+|q_{x}|-\mathbb{1}_{|q_{x}| ≥q_{th}} \cdot|q_{x}|(a \cdot S_{x}^{2} q_{x}^{2}+b \cdot S_{x}|q_{x}|+c)<\tilde{2} q_{g}+1$$$$In the relation, $$1_{|q_{x}| ≥q_{th}}$$ cannot be arithmetically computed. Thus, s has to be provided in the input layer as witness. And an additional lookup query is required to ensure the correctness of s . In conclusion, GeLU is already fully merged in level (B) and cannot be further merged.

高斯误差线性单元（GeLU） GeLU 操作无法被进一步合并，原因在于对公式 6 的验证需要校验如下范围约束关系：$$$$2 q_{g}-1 \leq q_{x}+|q_{x}|-\mathbb{1}_{|q_{x}| ≥q_{th}} \cdot|q_{x}|(a \cdot S_{x}^{2} q_{x}^{2}+b \cdot S_{x}|q_{x}|+c)<\tilde{2} q_{g}+1$$$$在该约束关系中，指示函数 $$\mathbb{1}_{|q_{x}| ≥q_{th}}$$ 无法通过算术运算直接求解。因此，需将变量 s 作为见证数据在输入层中传入，同时还需额外执行一次查表查询操作以验证 s 的正确性。综上，GeLU 操作在层级（B） 中已实现完全合并，无法再进行进一步的合并优化。

Normalization. The layer normalization constraint for level (B) is depicted in Equation 5. Level (C) and (D) further merges $$q_{\sigma_{i}}$$ with $$q_{y_{i j}}$$ . However, it only reduces the number of rounding constraints from $$s d+s$$ to $$s d$$ and is marginally beneficial.

层归一化 层级（B） 对应的层归一化约束如公式 5 所示。层级（C）与（D） 进一步将 $$q_{\sigma_{i}}$$ 与 $$q_{y_{ij}}$$ 进行合并，但该操作仅能将舍入约束的数量从 $$sd+s$$ 减少至 $$sd$$，收益十分有限。

9.2 本文矩阵乘法证明优化策略的普适性

本文 4.2 节提出的高效矩阵乘法证明构造方案包含三项核心技术。第一项为分组技术，该技术可降低通用场景下的计算开销，原因在于分组操作不对矩阵的稀疏度做任何假设。第二项为基于稀疏性的计算跳过技术，该技术仅在补零后的矩阵（维度为 2 的幂次）具备稀疏特性时方能发挥效用。但这一条件在实际的矩阵乘法场景中往往可以满足，因为矩阵的宽度或高度通常并非恰好等于 2 的幂次。第三项为基于预计算的有限域乘法缩减技术，该技术需借助输入矩阵的量化特性，因此其普适性主要覆盖绝大多数零知识机器学习场景。

9.3 zkGPT 的局限性

zkGPT 设计方案的核心局限性在于其对量化技术的依赖，这导致该方案无法直接用于神经网络浮点推理过程的证明。不过正如前文所述，当前绝大多数面向机器学习的零知识证明系统 [10, 18, 37, 40, 41, 55] 均因依赖量化技术而存在这一局限。未来可开展的研究方向包括：
1. 探索浮点运算场景下的证明生成方案
2. 探索面向大语言模型训练过程的证明生成方法
3. 探索针对大语言模型推理与训练的专用分布式证明生成系统
  
10. 结论

本文提出了一套面向大语言模型（LLMs）的高效零知识证明（ZKP）框架。针对大语言模型中线性层与非线性层的证明任务，我们所设计的高效方法实现了数量级的性能跃升。此外，我们在约束与电路两个层面均提出了对应的优化技术。最后，我们基于 GPT-2 模型完成了该方案的工程实现，评测结果表明，相比现有方法，本方案的性能得到了显著提升

11. 致谢

我们由衷感谢各位审稿人与指导专家对本研究工作提出的建设性意见。

伦理考量 

本研究聚焦于提升现有大语言模型（LLM）云端服务的透明度。我们提出的方法能够让大语言模型服务提供商向客户证实：模型输出的生成过程完全合规，同时不会泄露模型的隐私信息。研究过程中，我们严格遵循伦理规范，杜绝任何欺诈性操作、未经授权的数据披露、线上系统实测，以及其他可能危害团队成员安全的行为。综上，本研究致力于在不引入大语言模型固有伦理问题之外的新风险的前提下，提升大语言模型服务的透明度。

引用
[1]KasraAbbaszadeh,ChristodoulosPappas,JonathanKatz, and DimitriosPapadopoulos.Zero-knowledgeproofs of training for deep neural networks.CryptologyePrint Archive, 2024.
[2]Josh Achiam, Steven Adler, Sandhini Agarwal, LamaAhmad, Ilge Akkaya, Florencia Leoni Aleman, DiogoAlmeida, Janko Altenschmidt, Sam Altman, ShyamalAnadkat, et al.Gpt-4 technical report.arXiv preprintarXiv:2303.08774, 2023.
[3]EleniAdamopoulouandLefterisMoussiades.Anoverview of chatbot technology.InIFIP internationalconference onartificial intelligence applications andinnovations, pages 373–383. Springer, 2020.
[4]ArasuArun,SrinathSetty,andJustinThaler.Jolt:Snarks for virtual machines via lookups. InAnnual Inter-national Conference on the Theory and Applications ofCryptographic Techniques, pages 3–33. Springer, 2024.
[5]JimmyLeiBa,JamieRyanKiros,andGeoffreyEHinton.Layernormalization.arXivpreprintarXiv:1607.06450, 2016.
[6]David Balbás, Dario Fiore, Maria Isabel González Vasco,Damien Robissout, and Claudio Soriente.Modular sum-check proofs with applications to machine learning andimageprocessing.InProceedingsof the2023ACMSIGSAC Conference on Computer and CommunicationsSecurity, pages 1437–1451, 2023.
[7]GautamBotrel, ThomasPiellard, YoussefEl Housni,Ivo Kubjas, and Arya Tabaie.Consensys/gnark: v0.9.0,February 2023.
[8]Benedikt Bünz, Jonathan Bootle, Dan Boneh, AndrewPoelstra, Pieter Wuille, and Greg Maxwell. Bulletproofs:Short proofs for confidential transactions and more.In2018IEEEsymposiumonsecurityand privacy(SP),pages 315–334. IEEE, 2018.
[9]MatteoCampanelli,AntonioFaonio,DarioFiore,TianyuLi, andHelgerLipmaa.Lookuparguments:improvements,extensionsandapplicationstozero-knowledge decision trees.InIACR International Con-ference on Public-Key Cryptography, pages 337–369.Springer, 2024.
[10]Bing-Jyue Chen, Suppakit Waiwitlikhit, Ion Stoica, andDaniel Kang.Zkml: An optimizing system for ml infer-ence in zero-knowledge proofs.InProceedings of theNineteenth European Conference on Computer Systems,pages 560–574, 2024.
[11]Tianqi Chen, Thierry Moreau, Ziheng Jiang, LianminZheng,EddieYan,HaichenShen,MeghanCowan,LeyuanWang, YuweiHu, LuisCeze, etal.{TVM}:An automated{End-to-End}optimizing compiler fordeep learning.In13th USENIX Symposium on Oper-ating Systems Design and Implementation (OSDI 18),pages 578–594, 2018.
[12]XiaoWangChenkaiWeng.Emp-zktoolkit,2024.URL:https://github.com/emp-toolkit/emp-zk?tab=readme-ov-file#throughput-of-circuit-based-zk-protocol.
[13]Graham Cormode, Michael Mitzenmacher, and JustinThaler.Practical verified computation with streaminginteractive proofs. InProceedings of the 3rd Innovationsin Theoretical Computer Science Conference, pages 90–112, 2012.
[14]Tim Dettmers, Mike Lewis, Younes Belkada, and LukeZettlemoyer.Gpt3. int8 (): 8-bit matrix multiplicationfor transformers at scale.Advances in Neural Informa-tion Processing Systems, 35:30318–30332, 2022.
[15]TimDettmers, ArtidoroPagnoni, AriHoltzman, andLuke Zettlemoyer.Qlora: Efficient finetuning of quan-tized llms.InAdvances in Neural Information Process-ing Systems, volume 36, pages 10088–10115, 2023.
[16]LiamEagen,DarioFiore,andArielGabizon.cq:Cached quotients for fast lookups.Cryptology ePrintArchive, 2022.
[17]Jens Ernstberger, Chengru Zhang, Luca Ciprian, PhilippJovanovic, and Sebastian Steinhorst.Zero-knowledgelocation privacy via accurate floating point snarks.arXivpreprint arXiv:2404.14983, 2024.
[18]Boyuan Feng, Lianke Qin, Zhenfei Zhang, Yufei Ding,and Shumo Chu.Zen: An optimizing compiler for veri-fiable, zero-knowledge neural network inferences.Cryp-tology ePrint Archive, 2021.
[19]Boyuan Feng, Zheng Wang, Yuke Wang, Shu Yang, andYufei Ding.Zeno:A type-based optimization frame-work for zero knowledge neural network inference.InProceedings of the 29th ACM International Conferenceon Architectural Support for Programming Languagesand Operating Systems, pages 450–464, 2024.
[20]Amos Fiat and Adi Shamir. How to prove yourself: Prac-tical solutions to identification and signature problems.InConference on the theory and application of crypto-graphic techniques, pages 186–194. Springer, 1986.
[21]OpenAIForum.Gpt4-turbomore“stupid/lazy”-it’snotagpt4,2024.URL:https://community.openai.com/t/gpt4-turbo-more-stupid-lazy-its-not-a-gpt4/608008.
[22]OpenAI Forum.Openai did made gpt3.5 more stupid?,2024.URL:https://community.openai.com/t/openai-did-made-gpt3-5-more-stupid/262979.
[23]Ariel Gabizon and Zachary J Williamson.plookup: Asimplified polynomial protocol for lookup tables.Cryp-tology ePrint Archive, 2020.
[24]Ariel Gabizon, Zachary J Williamson, and Oana Ciob-otaru.Plonk:Permutationsoverlagrange-basesforoecumenicalnoninteractiveargumentsofknowledge.Cryptology ePrint Archive, 2019.
[25]Sanjam Garg, Aarushi Goel, Somesh Jha, Saeed Mahlou-jifar, Mohammad Mahmoody, Guru-Vamsi Policharla,andMingyuanWang.Experimentingwithzero-knowledgeproofsof training.InProceedingsof the2023 ACM SIGSAC Conference on Computer and Com-munications Security, pages 1880–1894, 2023.
[26]SanjamGarg,AbhishekJain,ZhengzhongJin,andYinuoZhang.Succinctzeroknowledgeforfloatingpoint computations.InProceedings of the 2022 ACMSIGSAC Conference on Computer and CommunicationsSecurity, pages 1203–1216, 2022.
[27]Sergey B Gashkov and Igor S Sergeev.Complexity ofcomputation in finite fields.Journal of MathematicalSciences, 191:661–685, 2013.
[28]LiorGoldberg,ShaharPapini,andMichaelRiabzev.Cairo–a turing-complete stark-friendly cpu architecture.Cryptology ePrint Archive, 2021.
[29]S Goldwasser, S Micali, and C Rackoff.The knowledgecomplexity of interactive proof-systems. InProceedingsof the seventeenth annual ACM symposium on Theoryof computing, pages 291–304, 1985.
[30]Shafi Goldwasser, Yael Tauman Kalai, and Guy N Roth-blum.Delegating computation: interactive proofs formuggles.JournaloftheACM(JACM), 62(4):1–64,2015.
[31]Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng,Yuan Zhang, Haomiao Yang, and Tianwei Zhang.Scal-able zero-knowledge proofs for non-linear functions inmachine learning.In33rd USENIX Security Symposium(USENIX Security 24), pages 3819–3836, 2024.
[32]Dan Hendrycks and Kevin Gimpel. Gaussian error linearunits (gelus).arXiv preprint arXiv:1606.08415, 2016.
[33]BernardJJansenandUdoPooch.Areviewofwebsearching studies and a framework for future research.journal of the American Society for Information Scienceand Technology, 52(3):235–246, 2001.
[34]FredJelinek,RobertLMercer,LalitRBahl,andJamesKBaker.Perplexity—ameasureofthediffi-culty of speech recognition tasks.The Journal of theAcoustical Society of America, 62(S1):S63–S63, 1977.
[35]DanielKang,TatsunoriHashimoto,IonStoica,andYi Sun.Scaling up trustless dnn inference with zero-knowledge proofs.arXiv preprint arXiv:2210.08674,2022.
[36]Sehoon Kim, Amir Gholami, Zhewei Yao, Michael WMahoney, and Kurt Keutzer.I-bert: Integer-only bertquantization.InInternational conference on machinelearning, pages 5506–5518. PMLR, 2021.
[37]Seunghwa Lee, Hankyung Ko, Jihye Kim, and HyunokOh. vcnn: Verifiable convolutional neural network basedon zk-snarks.Cryptology ePrint Archive, 2020.
[38]Alan Li, Qingkai Liang, and Mo Dong.Sparsity-awareprotocol for zk-friendly ml models: Shedding lights onpractical zkml.Cryptology ePrint Archive, 2024.
[39]T. Liu, T. Xie, J. Zhang, D. Song, and Y. Zhang.Pianist:Scalable zkrollups via fully distributed zero-knowledgeproofs.In2024 IEEE Symposium on Security and Pri-vacy (SP), pages 39–39, Los Alamitos, CA, USA, may2024. IEEE Computer Society.
[40]Tianyi Liu, Xiang Xie, and Yupeng Zhang.Zkcnn: Zeroknowledge proofs for convolutional neural network pre-dictions and accuracy.InProceedings of the 2021 ACMSIGSAC Conference on Computer and CommunicationsSecurity, pages 2968–2985, 2021.
[41]Tao Lu, Haoyu Wang, Wenjie Qu, Zonghui Wang, JinyeHe, Tianyang Tao, Wenzhi Chen, and Jiaheng Zhang.An efficient and extensible zero-knowledge proof frame-work for neural networks.Cryptology ePrint Archive,2024.
[42]CarstenLund,LanceFortnow,HowardKarloff,andNoam Nisan.Algebraic methods for interactive proofsystems.Journal of the ACM (JACM), 39(4):859–868,1992.
[43]MitchMarcus,BeatriceSantorini,andMaryAnnMarcinkiewicz.Building a large annotated corpus ofenglish: The penn treebank.Computational linguistics,19(2):313–330, 1993.
[44]Alfred J Menezes, Paul C Van Oorschot, and Scott AVanstone.Handbook of applied cryptography.CRCpress, 2018.
[45]StephenMerity.The wikitext long termdependencylanguagemodelingdataset.SalesforceMetamind, 9,2016.
[46]Wei Niu, Jiexiong Guan, Yanzhi Wang, Gagan Agrawal,and Bin Ren.Dnnfusion: accelerating deep neural net-works execution with advanced operator fusion.InPro-ceedings of the 42nd ACM SIGPLAN International Con-ference on Programming Language Design and Imple-mentation, pages 883–898, 2021.
[47]NVIDIA.Nvidia a100 datasheet, 2024.URL:https://www.nvidia.com/en-us/data-center/a100/.
[48]Denis Paperno, Germán Kruszewski, Angeliki Lazari-dou,QuanNgocPham,RaffaellaBernardi,SandroPezzelle, MarcoBaroni, Gemma Boleda, and RaquelFernández.Thelambadadataset:Wordpredictionrequiringabroaddiscoursecontext.arXivpreprintarXiv:1606.06031, 2016.
[49]Nicholas Pippenger.On the evaluation of powers andrelated problems. In17th Annual Symposium on Founda-tions of Computer Science (sfcs 1976), pages 258–263.IEEE Computer Society, 1976.[50]Alec Radford, Jeffrey Wu, Rewon Child, David Luan,DarioAmodei, IlyaSutskever, etal.Languagemod-els are unsupervised multitask learners.OpenAI blog,1(8):9, 2019.
[51]AlexSaltanov.Openaikeepsdumbingdownchatgpt,2024.URL:https://pub.aimind.so/openai-keeps-dumbing-down-chatgpt-6a6e4a173237.
[52]JacobTSchwartz.Fastprobabilisticalgorithmsforverificationofpolynomialidentities.JournaloftheACM (JACM), 27(4):701–717, 1980.
[53]Srinath Setty, Justin Thaler, and Riad Wahby. Unlockingthe lookup singularity with lasso.InAnnual Interna-tional Conference on the Theory and Applications ofCryptographicTechniques, pages180–209.Springer,2024.
[54]Ali Shahin Shamsabadi, Sierra Calanda Wyllie, NicholasFranzese, Natalie Dullerud, Sébastien Gambs, NicolasPapernot, Xiao Wang, and Adrian Weller.Confidential-profitt: confidential proof of fair training of trees. InTheEleventh International Conference on Learning Repre-sentations, 2022.
[55]Haochen Sun, Jason Li, and Hongyang Zhang.zkllm:Zero knowledge proofs for large language models. 2024.
[56]Justin Thaler. Time-optimal interactive proofs for circuitevaluation. InAnnual Cryptology Conference, pages 71–89. Springer, 2013.
[57]AshishVaswani, NoamShazeer, NikiParmar, JakobUszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser,and Illia Polosukhin. Attention is all you need.Advancesin neural information processing systems, 30, 2017.
[58]VictorVu,SrinathSetty,AndrewJBlumberg,andMichael Walfish.A hybrid architecture for interactiveverifiable computation.In2013 IEEE Symposium onSecurity and Privacy, pages 223–237. IEEE, 2013.
[59]RiadSWahby,IoannaTzialla,AbhiShelat,JustinThaler, and Michael Walfish.Doubly-efficient zksnarkswithouttrustedsetup.In2018IEEESymposiumonSecurity and Privacy (SP), pages 926–943. IEEE, 2018.
[60]SuppakitWaiwitlikhit, IonStoica, YiSun, TatsunoriHashimoto, andDanielKang.Trustlessauditswith-out revealing data or models. InForty-first InternationalConference on Machine Learning, 2024.
[61]Chenkai Weng, Kang Yang, Xiang Xie, Jonathan Katz,and Xiao Wang.Mystique:Efficient conversions for{Zero-Knowledge}proofswithapplicationstoma-chine learning.In30th USENIX Security Symposium(USENIX Security 21), pages 501–518, 2021.
[62]HowardWu,WentingZheng,AlessandroChiesa,Raluca Ada Popa, and Ion Stoica.DIZK: A distributedzero knowledge proof system.In27th USENIX Secu-rity Symposium (USENIX Security 18), pages 675–692,Baltimore, MD, August 2018. USENIX Association.
[63]Min-You Wu and Daniel D Gajski.Hypertool: A pro-gramming aid for message-passing systems.IEEE trans-actions on parallel and distributed systems, 1(3):330–343, 1990.
[64]GuangxuanXiao,JiLin,MickaelSeznec,HaoWu,Julien Demouth, and Song Han.Smoothquant: Accu-rateandefficientpost-trainingquantizationforlargelanguage models.InInternational Conference on Ma-chine Learning, pages 38087–38099. PMLR, 2023.
[65]Tiancheng Xie, Jiaheng Zhang, Zerui Cheng, Fan Zhang,Yupeng Zhang, Yongzheng Jia, Dan Boneh, and DawnSong.zkbridge:Trustlesscross-chainbridgesmadepractical.InProceedingsof the2022ACMSIGSACConference on Computer and Communications Security,pages 3003–3017, 2022.
[66]Arantxa Zapico, Vitalik Buterin, Dmitry Khovratovich,Mary Maller, Anca Nitulescu, and Mark Simkin.Caulk:Lookup arguments in sublinear time.InProceedings ofthe 2022 ACM SIGSAC Conference on Computer andCommunications Security, pages 3121–3134, 2022.
[67]Arantxa Zapico, Ariel Gabizon, Dmitry Khovratovich,Mary Maller, and Carla Rafols.Baloo: Nearly optimallookup arguments.Cryptology ePrint Archive, 2022.
[68]JiahengZhang,ZhiyongFang,YupengZhang,andDawn Song.Zero knowledge proofs for decision treepredictions and accuracy.InProceedings of the 2020ACM SIGSAC Conference on Computer and Communi-cations Security, pages 2039–2053, 2020.
[69]Jiaheng Zhang, Tianyi Liu, Weijie Wang, Yinuo Zhang,Dawn Song, Xiang Xie, and Yupeng Zhang.Doublyefficient interactive proofs for general arithmetic circuitswith linear prover time. InProceedings of the 2021 ACMSIGSAC Conference on Computer and CommunicationsSecurity, pages 159–177, 2021