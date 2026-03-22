import { AgendaSlide } from '../core';

const Agenda = () => (
  <AgendaSlide
    items={[
      { title: '1. 引言与背景', description: '问题设定、技术瓶颈与 Transformer 组件映射' },
      { title: '2. 核心组件：tlookup', description: '基于有理函数等价的 O(n) 并行查找论证' },
      { title: '3. 核心组件：zkAttn', description: '注意力机制的位移不变性与指数同态分解' },
      { title: '4. 工程优化与实验分析', description: '截断策略、误差分析与 13B 模型基准测试' },
    ]}
    date="2026年3月"
  />
);

export default Agenda;
