import { SectionSlide } from '../core';

const InterludeDilemma = () => (
  <SectionSlide
    number="1.1"
    title="问题设定：LLM 审计中的隐私困境"
    subtitle="The Privacy Dilemma in LLM Auditing"
    bullets={[
      '场景：执法机构需通过指定 prompt 审查云端 LLM 的输出合法性（如是否生成虚假、暴力或歧视性内容），并在法律语境下确认输出的真实性——排除服务商篡改结果的可能。',
      '矛盾：模型参数是 AI 企业的核心知识产权（训练成本可达数亿美元），企业拒绝直接公开模型权重供审查。',
      '零知识证明（ZKP）提供了一种可能的解决路径：Prover（AI 企业）在不泄露模型参数的前提下，向 Verifier（执法机构）证明推理结果的正确性。',
    ]}
    date="2026年3月"
    references='Sun et al. §1: "Law enforcement queries the model using designated prompts to test if the LLM generates illegal output." CCS 2024.'
  />
);

export default InterludeDilemma;
