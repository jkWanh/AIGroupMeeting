import React, { useState } from 'react';
import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import rfImg from '../assets/slides/DecisionTreeZKP-RF.png';
import dtImg from '../assets/slides/DecisionTreeZKP-DT.png';
import perfImg from '../assets/slides/zkdt.png';

type InfoCardProps = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
  onHover: (active: boolean) => void;
};

type OverlayCard = {
  icon: string;
  title: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
};

const InfoCard = ({ icon, title, summary, detail, onHover }: InfoCardProps) => (
  <Card title={undefined}>
    <div
      className="relative h-full min-h-[190px]"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <div className="flex items-center gap-4 text-slate-900">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
          {icon}
        </div>
        <div className="text-lg font-semibold">{title}</div>
      </div>
      <div className="mt-4 text-sm text-slate-600 space-y-2">{summary}</div>
      <div className="mt-4 text-xs text-slate-400">悬停查看更多</div>
      <div className="sr-only">{detail}</div>
    </div>
  </Card>
);

const DecisionTreeZKPSlide = () => {
  const cards: OverlayCard[] = [
    {
      icon: '🛡️',
      title: '领域开创者',
      summary: (
        <>
          <p>首个系统性研究决策树预测与准确性验证的 ZKML 工作。</p>
          <p>支持分类树、回归树与随机森林等多种变体。</p>
        </>
      ),
      detail: '通过统一的协议框架覆盖多种树结构与评估任务，为后续 ZKML 研究奠定基准。',
    },
    {
      icon: '🌲',
      title: '认证决策树 (ADT)',
      summary: (
        <>
          <p>哈希承诺直接绑定树结构。</p>
          <p>单次推理仅披露 O(h) 路径信息。</p>
        </>
      ),
      detail: '无需加载全树即可验证路径正确性，降低证明开销并保护模型 IP。',
    },
    {
      icon: '🧮',
      title: '置换检查优化',
      summary: (
        <>
          <p>特征多项式 + 置换检查。</p>
          <p>动态访问转为静态等式验证。</p>
        </>
      ),
      detail: '将 RAM 模型的动态访问约束成多项式关系，显著降低证明复杂度。',
    },
    {
      icon: '⚡',
      title: '性能指标',
      summary: (
        <>
          <p>1029 节点、23 层树。</p>
          <p>5000 样本：250s / 287 KB。</p>
        </>
      ),
      detail: (
        <div className="space-y-3">
          <p>验证时间约 15.6 秒，可扩展到随机森林场景。</p>
          <div className="grid grid-cols-2 gap-3">
            <img src={rfImg} alt="Decision Tree ZKP RF" className="h-24 w-full rounded-lg object-cover" />
            <img src={dtImg} alt="Decision Tree ZKP DT" className="h-24 w-full rounded-lg object-cover" />
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="Decision Tree ZKP"
      subtitle="Zhang et al., CCS 2020"
      summary="Zhang et al. (CCS 2020) 提出了首个决策树与随机森林 ZK 证明协议，借助 ADT 与置换检查将复杂度压到 O(d+h)，实现亚线性高效验证"
      footerDate="2026年1月"
      references="Jiaheng Zhang, Zhiyong Fang, Yupeng Zhang, and Dawn Song. Zero knowledge proofs for decision tree predictions and accuracy. CCS 2020."
    >
      <div className="grid grid-cols-[1fr_1.1fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage
              src={perfImg}
              alt="Decision Tree ZKP performance"
              caption="性能对比"
              subcaption="Zhang et al. (CCS 2020) 通过 ADT 与置换检查将复杂度降至 O(d+h)，实现决策树及随机森林模型的高效验证"
            />
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
          {cards.map((card, idx) => (
            <InfoCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              summary={card.summary}
              detail={card.detail}
              onHover={(active) => setActiveIndex(active ? idx : null)}
            />
          ))}
        </div>
        {activeIndex !== null && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                  {cards[activeIndex].icon}
                </div>
                <div>
                  <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                  <div className="mt-1 text-sm text-slate-500">Hover Detail</div>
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

export default DecisionTreeZKPSlide;
