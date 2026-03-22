import { ContentCenterSlide, SlideTable } from '../core';

const TransformerZKPMap = () => (
  <ContentCenterSlide
    title="Transformer 组件与 ZKP 技术的对应关系"
    subtitle="Mapping Transformer Components to ZKP Techniques"
    summary="每一类运算都有其最适配的零知识证明技术。这张「地图」是理解后续章节的关键。"
    date="2026年3月"
  >
    <SlideTable
      columns={[
        { key: 'component', header: 'Transformer 组件', headerClassName: 'bg-teal-50 text-teal-800' },
        { key: 'opType', header: '运算类型' },
        { key: 'zkpTech', header: 'ZKP 技术' },
        { key: 'chapter', header: '对应章节' },
      ]}
      rows={[
        {
          component: '线性层 (Linear Layers)',
          opType: '矩阵乘法（算术运算）',
          zkpTech: 'Sumcheck + 可验证矩阵乘法',
          chapter: '基础设施',
        },
        {
          component: '激活函数 (ReLU / GELU)',
          opType: '非算术运算（单变量）',
          zkpTech: 'tlookup（并行查表）',
          chapter: '第二章',
        },
        {
          component: 'LayerNorm',
          opType: '复合非算术运算',
          zkpTech: '链式 tlookup',
          chapter: '第四章',
        },
        {
          component: 'Attention (Softmax)',
          opType: '多变量非算术运算',
          zkpTech: 'zkAttn（专用协议）',
          chapter: '第三章',
        },
        {
          component: '嵌入层 (Embedding)',
          opType: '查表索引',
          zkpTech: '直接承诺（Commitment）',
          chapter: '基础设施',
        },
      ]}
    />
  </ContentCenterSlide>
);

export default TransformerZKPMap;
