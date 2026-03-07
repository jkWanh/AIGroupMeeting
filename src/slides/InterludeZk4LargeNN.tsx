import React from 'react';
import { SlideLayout } from '../components/Theme';

const InterludeZk4LargeNNSlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">1.3</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">zk4Large-NN</div>
          <div className="mt-3 text-xl font-semibold text-slate-700">
            Hybrid Domains and System-level Optimizations
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              关注超大规模模型在非线性算子处理（ReLU/Softmax）、内存墙及硬件调度上的系统级挑战
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              提出了跨域协议转换、子电路复用与编译器并行化调度的工程优化思想
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludeZk4LargeNNSlide;
