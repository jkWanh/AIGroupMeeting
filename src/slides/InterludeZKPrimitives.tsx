import { SlideLayout } from '../components/Theme';

const InterludeZKPrimitivesSlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">2.1</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">ZK 的原语</div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              <span className="font-semibold text-emerald-600">witness</span>
              <span className="text-emerald-700">：见证 / 轨迹</span>
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              <span className="font-semibold text-indigo-600">commitment</span>
              <span className="text-indigo-700">：承诺</span>
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              <span className="font-semibold text-amber-600">constraint</span>
              <span className="text-amber-700">：约束</span>
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              <span className="font-semibold text-rose-600">zero-knowledge protocols</span>
              <span className="text-rose-700">：证明协议</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludeZKPrimitivesSlide;
