import React from 'react';
import { SlideLayout } from '../components/Theme';

const InterludeZk4CNNSlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">1.2</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">zk4CNN</div>
          <div className="mt-3 text-xl font-semibold text-slate-700">
            Optimizing Convolutional Operators &amp; Linear Proofs
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              关注卷积等高度结构化算子的代数建模，以及针对固定拓扑结构的专用算术电路设计
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              提出了基于专用 GKR/Sum-check 协议实现线性级别证明速度的技术遗产
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludeZk4CNNSlide;
