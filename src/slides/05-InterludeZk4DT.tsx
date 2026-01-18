import React from 'react';
import { SlideLayout } from '../components/Theme';

const InterludeZk4DTSlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">1.1</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">zk4DT</div>
          <div className="mt-3 text-xl font-semibold text-slate-700">
            From Path Validation to Matrix Lookups
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              ZKML 的起点，关注决策树与随机森林中的非算术逻辑表达，及其在 RAM 模型下的动态分支访问瓶颈
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              提出了利用查找协议（Lookup Arguments）实现亚线性证明复杂度的验证范式
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludeZk4DTSlide;
