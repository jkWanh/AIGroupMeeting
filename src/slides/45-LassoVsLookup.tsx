import { useState } from 'react';
import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import virtualTableImg from '../assets/slides/virtualTable.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: React.ReactNode;
};

const LassoVsLookupSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '📏',
      title: 'plookup (2020)',
      summary: '基于排序的多项式约束',
      detail: (
        <>
          摘要：利用多项式约束与排序策略验证见证人元素属于预定义查找表。
          <br />
          缺陷（复杂度魔咒）：要求对整个表格 <Math formula="n" /> 进行承诺，复杂度为
          <Math formula="O(n+m)\log(n+m)" />。当 <Math formula="n" /> 极大时，数亿次 MSM 运算耗尽内存，
          排序开销在海量数据下无法承受。
        </>
      ),
    },
    {
      icon: '⚡',
      title: 'Caulk (CCS 2022)',
      summary: '预处理辅助的次线性查找',
      detail: (
        <>
          摘要：通过 KZG 承诺实现验证时间与表大小无关，证明时间与查找次数呈次线性关系。
          <br />
          缺陷（存储与设置墙）：仍需与表大小 <Math formula="n" /> 成正比的设置与存储。
          对于 <Math formula="2^{64}" /> 级别超大表，其 SRS 体积巨大到无法存储。
        </>
      ),
    },
    {
      icon: '💎',
      title: 'Baloo (CiC 2022)',
      summary: 'KZG 驱动的最优证明者',
      detail: (
        <>
          摘要：优化 Caulk 协议，通过改进多项式表示实现几乎最优的证明者时间与更小证明尺寸。
          <br />
          缺陷（承诺依赖性）：延续“必须先承诺整张表”范式，要求持有对完整表的 KZG 承诺。
          在 <Math formula="n" /> 极大时，计算原始承诺本身即为不可逾越的障碍。
        </>
      ),
    },
    {
      icon: '🔢',
      title: 'Modular sum-check (CCS 2023)',
      summary: '模块化和检验扩展',
      detail: (
        <>
          摘要：将 Sum-check 协议推广至模块化算术，优化神经网络层与图像处理算子的证明效率。
          <br />
          缺陷（解耦缺失）：未解决查找表解耦问题。若不结合 Lasso 的 Spark 技术，
          传统 Sum-check 在大表上的复杂度依然维持在 <Math formula="O(n)" />。
        </>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Lasso 与传统查找协议：性能天花板的突破"
      subtitle="Virtual Tables vs. Physical Commitments: Breaking the Barrier"
      summary="传统查找协议在大规模表上受制于承诺与复杂度瓶颈；Lasso 通过虚拟表与 Spark 分解避免全表承诺，显著降低验证开销。"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={virtualTableImg} alt="Virtual table vs physical commitment" />
        </div>

        <div className="relative grid grid-cols-2 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600/10 text-2xl">
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-red-600">{card.title}</div>
                    <div className="mt-1 text-xs text-slate-500">{card.summary}</div>
                  </div>
                </div>
              </Card>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                    {cards[activeIndex].icon}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-red-600">{cards[activeIndex].title}</div>
                    <div className="mt-1 text-sm text-slate-500">{cards[activeIndex].summary}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default LassoVsLookupSlide;
