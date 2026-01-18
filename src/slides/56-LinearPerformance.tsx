import { Card, Math } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import linearPerfImg from '../assets/slides/linear-perf.png';
import linearPerf2Img from '../assets/slides/linear-perf-2.png';

const LinearPerformanceSlide = () => (
  <SlideWithSummary
    title="线性层性能表现 —— 矩阵乘法加速实证"
    subtitle="Linear Layer Performance"
    summary="zkGPT 的 Bookkeeping 算法在 GPT-2 FFN 与全量 Transformer 块上分别取得 6.8x 与 6.5x 加速，将约 10 秒的证明缩短至秒级。"
    footerDate="2026年1月"
  >
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center gap-2">
            <SlideImage src={linearPerfImg} alt="GPT-2 FFN performance" />
            <div className="text-xs text-slate-500">GPT-2 FFN 层：加速比 6.8x</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SlideImage src={linearPerf2Img} alt="GPT-2 full matrix performance" />
            <div className="text-xs text-slate-500">全量矩阵乘法：10s → 1.5s（6.5x）</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🏗️</span>
            测试模型：GPT-2 Transformer Block
          </div>
          <div className="mt-3 text-sm text-slate-700">
            <div>矩阵配置：单个 Block 包含 4 类核心矩阵乘法。</div>
            <div className="mt-2">
              具体维度：<Math formula="768 \times 2304" />，<Math formula="768 \times 768" />，
              <Math formula="768 \times 3024" />，<Math formula="3024 \times 768" />。
            </div>
            <div className="mt-2">意义：覆盖典型 Self-Attention 与 FFN 结构。</div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🚀</span>
            性能里程碑：从 10 秒到秒级飞跃
          </div>
          <div className="mt-3 text-sm text-slate-700">
            <div>基准对比：Thaler 协议证明所有乘法需约 10 秒。</div>
            <div className="mt-2">
              优化结果：zkGPT 将耗时缩减 <span className="font-semibold">6.5 倍</span>，支撑“25 秒完成推理证明”目标。
            </div>
          </div>
        </Card>
      </div>
    </div>
  </SlideWithSummary>
);

export default LinearPerformanceSlide;
