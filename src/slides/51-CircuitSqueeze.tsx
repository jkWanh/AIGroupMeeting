import { useState } from 'react';
import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import throughputImg from '../assets/slides/throughput.png';
import parallelImg from '../assets/slides/parreal-2.png';

const CircuitSqueezeSlide = () => {
  const cards = [
    {
      icon: '🧱',
      title: 'sVOLE 系统的“通讯墙”',
      summary: '通讯负载高，算力提升收益低。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>现状：基于 sVOLE 的系统面临极高的网络通讯负载。</div>
          <div>缺憾：当网络成瓶颈，算力翻倍也难以获得实质加速。</div>
        </div>
      ),
    },
    {
      icon: '🔒',
      title: 'GKR 系统的“同步锁”',
      summary: '并行被锁在单层 Sumcheck 内。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>现状：并行操作局限在单层 Sumcheck 内部。</div>
          <div>缺憾：层数极深导致频繁线程同步，开销抵消并行收益。</div>
        </div>
      ),
    },
    {
      icon: '⛓️',
      title: '逐层依赖的“拓扑枷锁”',
      summary: '依赖顺序限制深度压缩。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            现状：若 <span className="font-semibold">b</span> 依赖 <span className="font-semibold">a</span>，则 b 必须位于 a 之后。
          </div>
          <div>挑战：不改变拓扑几乎无法压缩电路深度，需新机制打破串行依赖。</div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="电路压缩 (Circuit Squeeze) 的契机与挑战"
      subtitle="Circuit Squeeze: Motivation & Challenges"
      summary="现有 ZKP 框架在多线程并行化方面表现欠佳：sVOLE 受制于通讯开销，GKR 困于深层电路同步开销。即便在 emp-zk 等框架中，单纯加算力也难以突破通信与同步瓶颈，促使我们转向电路压缩的拓扑变革。"
      footerDate="2026年1月"
      references={
        <div className="space-y-2 text-xs text-slate-500">
          <div>
            Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng, Yuan Zhang, Haomiao Yang, and Tianwei Zhang.
            Scalable zero-knowledge proofs for non-linear functions in machine learning. USENIX Security 2024.
          </div>
          <div>
            Tao Lu, Haoyu Wang, Wenjie Qu, Zonghui Wang, Jinye He, Tianyang Tao, Wenzhi Chen, and Jiaheng Zhang.
            An efficient and extensible zero-knowledge proof framework for neural networks. Cryptology ePrint Archive, 2024.
          </div>
        </div>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center gap-2">
              <SlideImage src={throughputImg} alt="Emp-zk throughput" />
              <div className="text-xs text-slate-500">
                通讯带宽限制下，算力倍增提升不足 10%。
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <SlideImage src={parallelImg} alt="Parallel scaling" />
              <div className="text-xs text-slate-500">
                多线程并行加速比停滞。
              </div>
            </div>
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Card className="h-full">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <span className="text-lg">{card.icon}</span>
                  {card.title}
                </div>
                <div className="mt-2 text-xs text-slate-500">{card.summary}</div>
              </Card>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
              <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                <div className="mt-4">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default CircuitSqueezeSlide;
