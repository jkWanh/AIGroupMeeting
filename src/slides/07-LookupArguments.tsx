import React, { useState } from 'react';
import { Card } from '../components/Theme';
import lookupImg from '../assets/slides/lookup.png';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';

type BentoItem = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const LookupArgumentsSlide = () => {
  const items: BentoItem[] = [
    {
      icon: '🧩',
      title: '高维数据统一表达',
      summary: (
        <>
          <p>将决策树编码为矩阵。</p>
          <p>定位叶节点即矩阵查找任务。</p>
        </>
      ),
      detail:
        '把树结构映射为 N_tot × (2d+1) 的矩阵，预测过程等价于定位目标行并验证包含关系。',
    },
    {
      icon: '🛡️',
      title: '强安全性模型',
      summary: (
        <>
          <p>首个恶意承诺模型下安全方案。</p>
          <p>代数约束防止模型作恶。</p>
        </>
      ),
      detail:
        '即使模型提供者提交虚假承诺，协议仍通过代数约束强制遵循树状逻辑，避免矛盾答案。',
    },
    {
      icon: '⚡',
      title: '证明开销解耦',
      summary: (
        <>
          <p>基于 cq+ / zkcq+。</p>
          <p>复杂度主要与样本量 m 相关。</p>
        </>
      ),
      detail:
        '证明者计算复杂度几乎与总节点数 N_tot 解耦，实现亚线性证明。',
    },
    {
      icon: '📉',
      title: '极致精简的证明',
      summary: (
        <>
          <p>证明大小约 3.84 KB。</p>
          <p>较 Merkle 方案缩小到数 KB。</p>
        </>
      ),
      detail:
        'BLS12-381 下证明大小约 3.84 KB，显著优于 2020 CCS 方案的数百 KB 级别。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="查找协议的技术跃迁：从向量到矩阵"
      subtitle="Campanelli et al., PKC 2024"
      summary="Campanelli et al. (PKC 2024) 将查找协议从向量扩展到矩阵，引入矩阵查找参数，在恶意承诺模型下实现亚线性证明复杂度，性能提升近 100 倍。"
      footerDate="2026年1月"
      references="Matteo Campanelli, Antonio Faonio, Dario Fiore, Tianyu Li, and Helger Lipmaa. Lookup arguments: improvements, extensions and applications to zero-knowledge decision trees. PKC 2024."
    >
      <div className="grid grid-cols-[1fr_1.15fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={lookupImg}
              alt="Lookup comparison"
              caption="Prover Time 对比：Zhang et al. (CCS 2020) 为分钟级；本作提升至秒级"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            Vector Lookup → Matrix Lookup：用随机挑战实现列哈希归约，完成从向量到矩阵的映射。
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

export default LookupArgumentsSlide;
