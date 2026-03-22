import { ContentCenterSlide, Math, InfoCardGrid } from '../core';

const ErrorAnalysis = () => (
  <ContentCenterSlide
    title="误差分析：Theorem 7.1"
    subtitle="Error Bound of zkAttn (§7.1)"
    date="2026年3月"
    references='Sun et al. Theorem 7.1, §7.1, §7.3, CCS 2024.'
  >
    <div className="space-y-5 w-full">
      <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm space-y-3">
        <div className="text-sm font-semibold text-slate-800">Theorem 7.1 (Error Bound)</div>
        <div className="flex justify-center">
          <Math formula="\varepsilon_{\text{attn}} = O\!\left((K{-}M{-}L)\left(\frac{n}{\theta}\right)^{\!\frac{1}{K-M-L+1}}\right)" />
        </div>
        <div className="text-xs text-slate-500 text-center">
          K: 总分段数 &nbsp;|&nbsp; M: 最高有效截断数 &nbsp;|&nbsp; L: 最低有效截断数 &nbsp;|&nbsp; n: 序列长度 &nbsp;|&nbsp; θ: 输出缩放因子
        </div>
        <div className="text-sm text-slate-600">
          zkAttn 的误差源于两个方面：(1) ẑ 舍入导致归一化不精确；(2) 查找表中各段的量化舍入误差。
          归一化检查要求行和落在 <Math formula="[(1{-}\varepsilon_{\text{attn}})\theta,\;(1{+}\varepsilon_{\text{attn}})\theta]" /> 范围内。
        </div>
      </div>

      <InfoCardGrid
        columns={3}
        items={[
          {
            icon: '📐',
            title: '与分段策略无关',
            summary: <>仅依赖 B_L 和 B_(K-M)</>,
            detail: (
              <>
                ε_attn 不依赖于各段的具体划分 B^(k)，仅取决于最低段阈值 B_L 和最高段阈值 B_(K−M)。
                这为均匀分配查找表大小提供了自由度，有利于压缩最大单表的内存开销。
              </>
            ),
          },
          {
            icon: '⚖️',
            title: '精度-效率权衡',
            summary: <>减小 K−M−L 降低误差但增大表</>,
            detail: (
              <>
                减少有效分段数可降低误差，但每个分段的查找表更大。
                论文选取 K=5, L=3 在 A100 40GB 上实现了 ε_attn ≈ 10^(-2) 的误差水平，
                与 FP16 舍入误差量级相当。
              </>
            ),
          },
          {
            icon: '📊',
            title: '实测验证',
            summary: <>PPL 增加 {'<'} 0.01（13B）</>,
            detail: (
              <>
                理论误差界在实验中得到验证：C4 数据集上 OPT-13B 困惑度仅增加 0.01（12.06 → 12.07），
                证明量化方案忠实保留了原始模型的语言建模能力。
              </>
            ),
          },
        ]}
      />
    </div>
  </ContentCenterSlide>
);

export default ErrorAnalysis;
