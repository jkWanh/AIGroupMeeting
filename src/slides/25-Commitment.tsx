import { useState } from 'react';
import { Card, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import commitmentImg from '../assets/slides/commitment-kzg.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const CommitmentSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🔒',
      title: '密码学双重特性',
      summary: '绑定性与隐藏性的统一',
      detail:
        '承诺如同带锁的透明信箱：Prover 投入数据后无法反悔或修改（绑定性），Verifier 能看到信箱但无法窥探内部（隐藏性）。',
    },
    {
      icon: '⏳',
      title: '极致压缩：KZG 与椭圆曲线',
      summary: '从百亿参数到单一曲线点',
      detail:
        'KZG 多项式承诺将数 GB 权重映射为多项式，并压缩为椭圆曲线上几十字节的点，是解决内存爆炸的关键基础。',
    },
    {
      icon: '🔄',
      title: '双模态部署',
      summary: '静态锚点与动态轨迹',
      detail:
        '模型权重承诺是静态的，一次生成全网复用；中间计算值承诺是动态的，随推理实时生成，锁定计算轨迹。',
    },
    {
      icon: '🗣️',
      title: '协议交互的基石',
      summary: '基于承诺的数学询问',
      detail:
        '验证者不直接读取 Witness，而是向承诺发起数学挑战；Prover 生成简短 Opening Proof 进行回应。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="原语 2：承诺 (Commitment) —— 见证数据的密码学封条"
      subtitle="Binding, Hiding, and Succinctness via Elliptic Curves"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={commitmentImg} alt="Commitment via KZG" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">承诺 (Commitment)</strong>
            是见证数据的密码学“封条”与“指纹”。借助 KZG 等原语，将百亿级状态空间压缩为微小椭圆曲线点，确保不可篡改与对外不可见，并支持低通信开销的数学查询。
          </div>

          <div className="grid grid-cols-2 gap-4">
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
                      <div className="text-sm font-semibold text-slate-900">{card.title}</div>
                      <div className="mt-1 text-xs text-slate-500">{card.summary}</div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {activeIndex !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl">
                    {cards[activeIndex].icon}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                    <div className="mt-1 text-sm text-slate-500">{cards[activeIndex].summary}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-slate-700">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideLayout>
  );
};

export default CommitmentSlide;
