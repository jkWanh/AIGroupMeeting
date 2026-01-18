import { useState } from 'react';
import { SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import workflowImg from '../assets/slides/workflow.png';

const ZKGPTWorkflowSlide = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <SlideLayout
      title="2.2 zkGPT 协议工作流：端到端的可信推理"
      subtitle="End-to-End Workflow: From Witness Commitment to Succinct Verification"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col items-center gap-6">
        <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={workflowImg} alt="zkGPT workflow" />
        </div>

        <div
          className={`w-full max-w-5xl rounded-2xl border border-slate-200 bg-white/90 p-5 text-sm leading-relaxed text-slate-700 shadow-sm transition-transform duration-200 ${
            isHovered ? 'scale-[1.02]' : ''
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          zkGPT 协议将 LLM 推理验证分解为三个核心阶段。首先，输入层整合
          <span className="font-semibold text-red-600">公开嵌入</span>
          与
          <span className="font-semibold text-red-600">私密见证（权重、中间值及查表请求）</span>
          ，并利用
          <span className="font-semibold text-red-600">静态与动态承诺</span>
          实现数据锁定。随后，系统执行分治证明：通过
          <span className="font-semibold text-red-600">Lasso 协议</span>
          校验
          <span className="font-semibold text-red-600">非算术约束</span>
          ，并利用
          <span className="font-semibold text-red-600">优化 GKR 协议</span>
          高效验证矩阵乘法等
          <span className="font-semibold text-red-600">算术关系</span>
          。最后，通过
          <span className="font-semibold text-red-600">证明归约</span>
          与
          <span className="font-semibold text-red-600">解承诺</span>
          技术，将全流程的计算完整性收敛至对输入层
          <span className="font-semibold text-red-600">初始承诺的验证</span>
          ，确保 LLM 推理结果的真实可信。
        </div>
      </div>
    </SlideLayout>
  );
};

export default ZKGPTWorkflowSlide;
