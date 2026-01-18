import React from 'react';
import { SlideLayout, Card } from '../components/Theme';

const AgendaSlide = () => (
  <SlideLayout title="目录" subtitle="Agenda" footerDate="2026年1月">
    <div className="grid grid-cols-2 gap-6">
      <Card title="1. ZKML 的演进与时代局限">
        <p className="text-slate-600">从 CNN 到 Transformer 的范式转移</p>
      </Card>
      <Card title="2. ZK4LLM 的原语、工作流与挑战">
        <p className="text-slate-600">承诺、约束与零知识保障机制</p>
      </Card>
      <Card title="3. zkGPT 核心技术">
        <p className="text-slate-600">线性 & 非线性极致协同优化</p>
      </Card>
      <Card title="4. 性能验证与未来愿景">
        <p className="text-slate-600">性能、内存与流水线展望</p>
      </Card>
    </div>
  </SlideLayout>
);

export default AgendaSlide;
