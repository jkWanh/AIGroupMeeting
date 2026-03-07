import { useState } from 'react';
import { Card, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import witnessImg from '../assets/slides/witness-extraction.png';

type InsightCard = {
  icon: string;
  title: string;
  summary: string;
  detail: string;
};

const WitnessDataSlide = () => {
  const cards: InsightCard[] = [
    {
      icon: '🏗️',
      title: '静态见证：模型权重',
      summary: '预生成的模型资产',
      detail:
        '量化后的百亿级模型参数作为“静态见证”在预处理阶段完成记录，其正确性等价于模型持有者的数字签名，可供多次推理复用。',
    },
    {
      icon: '🧬',
      title: '动态见证：中间激活值',
      summary: '推理轨迹的实时记录',
      detail:
        '包含 LLM 各层计算产生的中间张量数据，与用户 Prompt 强相关，记录 Token 生成的每一步演变，是矩阵乘法验证等协议的核心输入。',
    },
    {
      icon: '🔍',
      title: '逻辑见证：查找表请求',
      summary: '非线性算子的查询存根',
      detail:
        '针对 Softmax、GeLU 等算子，将推理时输入输出对记录为查询请求，作为算术电路与非线性真相表之间的逻辑纽带。',
    },
    {
      icon: '🎙️',
      title: '完整性保障：见证数据提取',
      summary: '不可篡改的轨迹捕获',
      detail:
        '推理执行阶段通过旁路拦截完整捕捉上述三类数据，确保承诺与实际推理过程在物理上对齐。',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout
      title="原语 1：见证数据 (Witness) —— 证明系统的核心驱动"
      subtitle="The Hidden Engine: Weights, Intermediates, and Lookups"
      footerDate="2026年1月"
    >
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={witnessImg} alt="Witness extraction" />
          </div>
        </div>

        <div className="relative space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
            <strong className="text-slate-900">见证数据 (Witness)</strong>
            是 zkGPT 系统的核心驱动数据，包含预生成模型权重、运行时中间激活值与查找表查询请求，完整记录从输入到输出的计算轨迹。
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

export default WitnessDataSlide;
