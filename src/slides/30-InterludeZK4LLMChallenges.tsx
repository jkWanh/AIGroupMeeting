import { SlideLayout } from '../components/Theme';

const InterludeZK4LLMChallengesSlide = () => (
  <SlideLayout title="" footerDate="2026年1月">
    <div className="relative h-full">
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr] gap-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-500">2.3</div>
          <div className="mt-2 text-4xl font-bold text-slate-900">zk4LLM 的挑战</div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-lg text-slate-700">
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              庞大规模的线性层
            </div>
            <div className="w-full rounded-2xl border border-slate-200 bg-white/90 p-6 text-center shadow-sm">
              高效证明非线性层
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default InterludeZK4LLMChallengesSlide;
