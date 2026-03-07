import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import zeroCostImg from '../assets/slides/zero-cost.png';

const ZeroCostSqueezeSlide = () => (
  <SlideWithSummary
    title="零开销电路压缩 —— 承诺驱动的拓扑解耦"
    subtitle="Zero-Cost Circuit Squeeze with Commitments"
    summary="zkGPT 借鉴 Plonk，将中间结果以 Advice 在输入层预先承诺，打破 GKR 逐层依赖。子电路可横向整合成宽而浅结构，且承诺本就必需，实现零额外开销的并行度飞跃。"
    footerDate="2026年1月"
  >
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SlideImage src={zeroCostImg} alt="Zero-cost circuit squeeze" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🔗</span>
            打破拓扑枷锁
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>
              原理：在 GKR 电路中，若变量 <span className="font-semibold">b</span> 依赖{' '}
              <span className="font-semibold">a</span>，通常必须串行部署。
            </div>
            <div className="mt-2">
              突破：输入层对中间结果承诺后，子电路直接从“承诺锚点”读取输入，获得拓扑独立性。
            </div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">⚡</span>
            零开销压缩
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>
              机制：LLM 电路本就需要对取整约束中间结果生成 Advice 承诺，因此压缩无需额外承诺开销。
            </div>
            <div className="mt-2">
              效率：电路从 <span className="font-semibold">j</span> 层跃迁至{' '}
              <span className="font-semibold">(j-i+1)</span> 层，显著缩减深度。
            </div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🏎️</span>
            并行效率的物理级提升
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>效果：电路从“深而窄”转为“极宽且浅”。</div>
            <div className="mt-2">
              红利：突破 Fiat–Shamir 对并行范围的限制，让多核算力在单层 Sumcheck 中饱和利用。
            </div>
          </div>
        </Card>
      </div>
    </div>
  </SlideWithSummary>
);

export default ZeroCostSqueezeSlide;
