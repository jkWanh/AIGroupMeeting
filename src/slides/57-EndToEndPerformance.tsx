import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import e2ePerfImg from '../assets/slides/e2e-perf.png';
import e2ePerf2Img from '../assets/slides/e2e-perf-2.png';

const EndToEndPerformanceSlide = () => (
  <SlideWithSummary
    title="端到端性能表现 —— 多维性能对比"
    subtitle="End-to-End Performance"
    summary="zkGPT 在 GPT-2 推理证明端到端测试中实现 185 倍加速，证明时间缩短至 25 秒以内，并在通信效率上较 VOLE 方案提升 23,000 倍。"
    footerDate="2026年1月"
    references={
      <div className="space-y-2 text-xs text-slate-500">
        <div>
          Bing-Jyue Chen, Suppakit Waiwitlikhit, Ion Stoica, and Daniel Kang. Zkml: An optimizing system for ml
          inference in zero-knowledge proofs. EuroSys 2024, pages 560–574.
        </div>
        <div>
          Meng Hao, Hanxiao Chen, Hongwei Li, Chenkai Weng, Yuan Zhang, Haomiao Yang, and Tianwei Zhang. Scalable
          zero-knowledge proofs for non-linear functions in machine learning. USENIX Security 2024, pages 3819–3836.
        </div>
        <div>
          Tao Lu, Haoyu Wang, Wenjie Qu, Zonghui Wang, Jinye He, Tianyang Tao, Wenzhi Chen, and Jiaheng Zhang. An
          efficient and extensible zero-knowledge proof framework for neural networks. Cryptology ePrint Archive,
          2024.
        </div>
        <div>Haochen Sun, Jason Li, and Hongyang Zhang. zkLLM: Zero knowledge proofs for large language models. 2024.</div>
      </div>
    }
  >
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center gap-2">
            <SlideImage src={e2ePerfImg} alt="End-to-end time comparison" />
            <div className="text-xs text-slate-500">时间维度：ZKML &gt; 1 小时 vs. zkGPT 20–25 秒</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SlideImage src={e2ePerf2Img} alt="End-to-end bandwidth comparison" />
            <div className="text-xs text-slate-500">带宽维度：VOLE 方案 vs. zkGPT（23,000x）</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🚀</span>
            非交互式的性能红利
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>对比 ZKML：zkGPT 已快约 13 倍（~5 分钟），关键在于规避 FFT 开销。</div>
            <div className="mt-2">最终加速：完全优化后达到 185 倍，实现秒级 GPT-2 证明。</div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">📡</span>
            通信与验证的极致压缩
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>对比 VOLE 方案：zkGPT 证明体积缩小两个数量级。</div>
            <div className="mt-2">优势：通信效率提升 23,000 倍，并支持公开验证。</div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">💻</span>
            硬件通用性与并行效率
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>基准测试：CPU 多线程下性能碾压 ZKML，逼近 A100 上的 zkLLM。</div>
            <div className="mt-2">结论：算法级优化胜过单纯硬件堆料。</div>
          </div>
        </Card>
      </div>
    </div>
  </SlideWithSummary>
);

export default EndToEndPerformanceSlide;
