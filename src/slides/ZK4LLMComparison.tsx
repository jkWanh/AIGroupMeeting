import { useState } from 'react';
import { Math, SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import compImg from '../assets/slides/comp.png';

const ZK4LLMComparisonSlide = () => {
  const [isTableHovered, setIsTableHovered] = useState(false);

  const table = (
    <div className="grid grid-cols-[1.1fr_1fr_1fr_1fr_1fr] text-sm">
      <div className="bg-slate-100 px-4 py-3 font-semibold text-slate-700">维度</div>
      <div className="bg-emerald-50 px-4 py-3 font-semibold text-emerald-700">ZKML</div>
      <div className="bg-indigo-50 px-4 py-3 font-semibold text-indigo-700">Scalable ZK</div>
      <div className="bg-amber-50 px-4 py-3 font-semibold text-amber-700">Efficient and Extensible ZKP</div>
      <div className="bg-rose-50 px-4 py-3 font-semibold text-rose-700">zkLLM</div>

      <div className="border-t border-slate-200 px-4 py-3 font-semibold text-slate-700">核心路径</div>
      <div className="border-t border-slate-200 px-4 py-3 text-emerald-700">Halo2/Plonkish 编译优化</div>
      <div className="border-t border-slate-200 px-4 py-3 text-indigo-700">分段查表 (Table Lookup)</div>
      <div className="border-t border-slate-200 px-4 py-3 text-amber-700">VOLE/Wolverine 模块化</div>
      <div className="border-t border-slate-200 px-4 py-3 text-rose-700">CUDA 加速 + zkAttn</div>

      <div className="border-t border-slate-200 px-4 py-3 font-semibold text-slate-700">典型性能</div>
      <div className="border-t border-slate-200 px-4 py-3 text-emerald-700">GPT-2 单 Token 约 1 小时</div>
      <div className="border-t border-slate-200 px-4 py-3 text-indigo-700">非线性算子加速 50-179x</div>
      <div className="border-t border-slate-200 px-4 py-3 text-amber-700">支持多种 NN 层扩展</div>
      <div className="border-t border-slate-200 px-4 py-3 text-rose-700">13B 模型证明约 15 分钟</div>

      <div className="border-t border-slate-200 px-4 py-3 font-semibold text-slate-700">核心瓶颈</div>
      <div className="border-t border-slate-200 px-4 py-3 text-emerald-700">内存墙：需 1TB RAM</div>
      <div className="border-t border-slate-200 px-4 py-3 text-indigo-700">
        复杂度：查表 <Math formula="O(m \log m)" />
      </div>
      <div className="border-t border-slate-200 px-4 py-3 text-amber-700">通讯墙：层间交互巨大</div>
      <div className="border-t border-slate-200 px-4 py-3 text-rose-700">带宽墙：Prover 负载重</div>
    </div>
  );

  return (
    <SlideLayout title="当下ZK4LLM 方案的横向对比" footerDate="2026年1月">
      <div className="grid grid-cols-[0.7fr_1.3fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <SlideImage src={compImg} alt="ZK4LLM comparison" />
          </div>
        </div>

        <div
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm"
          onMouseEnter={() => setIsTableHovered(true)}
          onMouseLeave={() => setIsTableHovered(false)}
        >
          {table}
        </div>
      </div>

      {isTableHovered && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
            {table}
          </div>
        </div>
      )}
    </SlideLayout>
  );
};

export default ZK4LLMComparisonSlide;
