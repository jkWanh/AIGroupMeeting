import { Card } from '../components/Theme';
import SlideImage from './SlideImage';
import SlideWithSummary from './SlideWithSummary';
import futureImg from '../assets/slides/future.png';

const FutureZKLLMSlide = () => (
  <SlideWithSummary
    title="未来展望 —— 异构场景下的 zkGPT 优化"
    subtitle="Future Optimization of zkGPT in Heterogeneous Scenarios"
    summary="zkGPT 已证明 LLM 实时验证可行。未来将通过异构加速、动态存储管理与底层算子深研，构建支撑万亿参数规模的工业级零知识证明算力平台。"
    footerDate="2026年1月"
  >
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SlideImage src={futureImg} alt="ZKLLM evolution roadmap" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">⚡</span>
            异构流水线：CPU + GPU 深度协同
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>愿景：构建针对 GPT 架构特化的 ZK-Engine。</div>
            <div className="mt-2">
              路径：GPU 负责高吞吐 MSM，CPU 处理 GKR 逻辑规约，构建全异步证明流水线。
            </div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🧠</span>
            内存墙突破：动态分页与调度
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>现状：200GB+ 的内存峰值是部署主要障碍。</div>
            <div className="mt-2">
              方案：引入动态内存处理模式（Paging/Swap），以时间换空间，支撑中轻量级服务器部署。
            </div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="text-lg">🛠️</span>
            算子深研：底层原语的“无缝”融合
          </div>
          <div className="mt-2 text-sm text-slate-700">
            <div>方向：深入有限域运算（FF）与椭圆曲线（EC）算子层。</div>
            <div className="mt-2">
              逻辑：通过算子融合减少“气泡”与上下文切换，消除不必要的数据搬运。
            </div>
          </div>
        </Card>
      </div>
    </div>
  </SlideWithSummary>
);

export default FutureZKLLMSlide;
