import { ContentCenterSlide, Mermaid } from '../core';

const pipelineChart = `flowchart LR
    subgraph 算术运算
    A["Z ← QK^T"] -->|Sumcheck| B["Z' ← Z − ẑ·1^T"]
    end
    subgraph zkAttn 核心
    B --> C["b 进制分解\nx^(0)...x^(K-1)"]
    C --> D["K 个 tlookup\ny^(k) ← T^(k)[x^(k)]"]
    D --> E["乘积验证\nY = ∏ y^(k)"]
    end
    E --> F["行和检查\nŷ ∈ [θ−E, θ+E]"]
    F --> G["O ← Y · V"]
    G -->|Sumcheck| H["输出"]`;

const ZkAttnPipeline = () => (
  <ContentCenterSlide
    title="zkAttn 完整协议流程（Protocol 2）"
    subtitle="The Complete zkAttn Pipeline"
    summary="zkAttn 将注意力机制的验证分解为 5 个阶段：矩阵乘法 → 位移调整 → 分段查表 → 归一化检查 → 输出投影。其中算术部分用 Sumcheck，非算术部分用 tlookup，归一化用容忍误差检查。"
    date="2026年3月"
    references='Sun et al. Protocol 2, §5.2, CCS 2024.'
  >
    <div className="space-y-4 w-full">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <Mermaid chart={pipelineChart} />
      </div>
      <div className="grid grid-cols-5 gap-3">
        {[
          { step: '①', label: 'Z = QK^T', desc: 'Sumcheck 验证矩阵乘法' },
          { step: '②', label: '位移 + 分解', desc: "Z' → K 位 b 进制分解" },
          { step: '③', label: 'K 个 tlookup', desc: '并行验证各段指数运算' },
          { step: '④', label: '归一化检查', desc: 'ŷ ∈ [(1−ε)θ, (1+ε)θ]' },
          { step: '⑤', label: 'O = Y·V', desc: 'Sumcheck 验证最终投影' },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-slate-200 bg-white/90 p-3 text-center shadow-sm"
          >
            <div className="text-lg font-bold text-teal-700">{item.step}</div>
            <div className="mt-1 text-sm font-semibold text-slate-800">{item.label}</div>
            <div className="mt-1 text-xs text-slate-500">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </ContentCenterSlide>
);

export default ZkAttnPipeline;
