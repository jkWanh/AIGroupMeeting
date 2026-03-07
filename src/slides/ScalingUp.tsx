import React, { useState } from 'react';
import { Card } from '../components/Theme';
import scalingImg from '../assets/slides/ScalingupTrustlessDNN.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const ScalingUpSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🌍',
      title: '突破规模瓶颈',
      summary: (
        <>
          <p>首个 ImageNet 级验证方案。</p>
          <p>MobileNet v2 保持 79% Top-5。</p>
        </>
      ),
      detail:
        '实现全分辨率 ImageNet 模型推理证明，证明大规模深度网络的验证可行性。',
    },
    {
      icon: '📊',
      title: '非线性算子的查表革命',
      summary: (
        <>
          <p>Halo2 Lookup 直接处理非线性。</p>
          <p>显著降低电路深度。</p>
        </>
      ),
      detail:
        '摒弃高成本代数近似，查找表成为性能提升的关键路径。',
    },
    {
      icon: '🔐',
      title: '标准密码学假设下的简洁性',
      summary: (
        <>
          <p>ZK-SNARKs 实现非交互验证。</p>
          <p>适配 MLaaS 与分布式推理。</p>
        </>
      ),
      detail:
        '验证者仅需简短证明即可确认推理结果，通信开销极低。',
    },
    {
      icon: '⚡',
      title: '数量级的性能碾压',
      summary: (
        <>
          <p>相较 ZEN 提速 10× ~ 10,000×。</p>
          <p>证明从理论走向工程实用。</p>
        </>
      ),
      detail:
        '在普通硬件上完成 MobileNet v2 证明，展示实际可部署的性能水平。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Scaling Up. (2022)：迈向 ImageNet 级别的非交互式证明"
      subtitle='Kang et al., "Scaling up Trustless DNN Inference with Zero-Knowledge Proofs" (2022)'
      summary="Kang et al. (2022) 基于 Halo2 与 Lookup 处理非线性，实现 ImageNet 级非交互证明，MobileNet v2 在普通硬件上完成验证，较 ZEN 提速 10×–10,000×。"
      footerDate="2026年1月"
      references="Daniel Kang, Tatsunori Hashimoto, Ion Stoica, and Yi Sun. Scaling up trustless DNN inference with zero-knowledge proofs. 2022."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={scalingImg}
              alt="Scaling up trustless DNN"
              caption="从小规模模型跨越到 ImageNet 级验证，并引入 Lookup 加速非线性"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            关键启示：Halo2 的性能红利 + Lookup 是非线性的“银弹”。
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {items.map((item, idx) => (
              <Card key={item.title} title={undefined}>
                <div
                  className="relative h-full min-h-[170px]"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div className="flex items-center gap-3 text-slate-900">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                      {item.icon}
                    </div>
                    <div className="text-base font-semibold">{item.title}</div>
                  </div>
                  <div className="mt-3 text-sm text-slate-600 space-y-2">{item.summary}</div>
                  <div className="mt-3 text-xs text-slate-400">悬停查看更多</div>
                </div>
              </Card>
            ))}
          </div>
          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-[520px] rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                    {items[activeIndex].icon}
                  </div>
                  <div className="text-base font-semibold text-slate-900">{items[activeIndex].title}</div>
                </div>
                <div className="mt-3 text-sm text-slate-700">{items[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ScalingUpSlide;
