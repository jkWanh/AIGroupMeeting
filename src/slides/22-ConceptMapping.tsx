import { SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import conceptImg from '../assets/slides/concept.png';

const ConceptMappingSlide = () => (
  <SlideLayout
    title="概念映射：LLM 推理的密码学转译"
    subtitle="Mapping Machine Learning to Zero-Knowledge Primitives"
    footerDate="2026年1月"
  >
    <div className="grid grid-cols-[0.8fr_1.2fr] gap-6">
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={conceptImg} alt="Concept mapping" />
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-[1fr_0.5fr_1fr] items-center gap-4 text-sm text-slate-700">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">ML World</div>
          <div />
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">ZK World</div>

          {[
            {
              left: '网络结构与算子 (Layers/Ops)',
              right: '数学约束 (Constraints)',
            },
            {
              left: '模型权重与激活值 (Weights/Data)',
              right: '见证数据 (Witness)',
            },
            {
              left: '数据校验与指纹 (Hashing)',
              right: '数据承诺 (Commitment)',
            },
            {
              left: '推理执行过程 (Inference)',
              right: '证明/验证协议 (Protocol)',
            },
          ].map((row) => (
            <div key={row.left} className="contents">
              <div className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-right shadow-sm">
                {row.left}
              </div>
              <div className="flex items-center justify-center">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-teal-500/60 to-transparent" />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm">
                {row.right}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-center text-sm font-semibold text-red-600 shadow-sm">
          输入决定 Witness；模型决定约束；协议验证运算成立。
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default ConceptMappingSlide;
