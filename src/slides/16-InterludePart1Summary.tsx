import React from 'react';
import { SlideLayout } from '../components/Theme';

const InterludePart1SummarySlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">1.4</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">Part 1 总结</div>
          <div className="mt-3 text-xl font-semibold text-slate-700">旧 ZKML 面对 Transformer 时代的三大挑战</div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludePart1SummarySlide;
