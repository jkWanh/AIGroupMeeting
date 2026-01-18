import { useState, type ReactNode } from 'react';
import { SlideLayout, Math } from '../components/Theme';

type ThalerCard = {
  title: string;
  summary: ReactNode;
  detail: ReactNode;
};

const ThalerSumcheckSlide = () => {
  const cards: ThalerCard[] = [
    {
      title: '问题定义与维度对齐',
      summary: '输入/输出矩阵定义与 Padding 规则。',
      detail: (
        <div className="text-sm text-slate-700">
          <div className="flex flex-wrap items-center gap-3">
            <div className="font-semibold text-slate-900">输入矩阵：</div>
            <Math formula="A \in \mathbb{F}^{n \times m}" />
            <span>,</span>
            <Math formula="B \in \mathbb{F}^{m \times k}" />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <div className="font-semibold text-slate-900">输出矩阵：</div>
            <Math formula="C = A \times B \in \mathbb{F}^{n \times k}" />
          </div>
          <div className="mt-3 text-slate-600">
            关键处理：所有维度均填充（Padding）至 <span className="font-semibold text-slate-900">2 的整数次幂</span>{' '}
            以适配和检验协议。
          </div>
        </div>
      ),
    },
    {
      title: '逻辑规约示意',
      summary: (
        <div className="flex justify-center">
          <Math
            display
            formula="\tilde{C}(r \| r') = \sum_{c \in \{0,1\}^{\lceil \log m \rceil}} \tilde{A}(r \| c) \cdot \tilde{B}(c \| r')"
          />
        </div>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          <div className="text-slate-600">
            验证者选取随机点 <Math formula="z = r \| r'" />，其中
            <Math formula="r \in \mathbb{F}^{\lceil\log n\rceil}" />，
            <Math formula="r' \in \mathbb{F}^{\lceil\log k\rceil}" />。
          </div>
          <div className="mt-4 flex justify-center">
            <Math
              display
              formula="\tilde{C}(r \| r') = \sum_{c \in \{0,1\}^{\lceil \log m \rceil}} \tilde{A}(r \| c) \cdot \tilde{B}(c \| r')"
            />
          </div>
          <div className="mt-3 text-slate-600">
            通过 Sumcheck 协议，证明目标从证明 <Math formula="C" /> 的正确性转化为在所有
            <Math formula="c \in \{0,1\}^{\lceil \log m \rceil}" /> 上校验
            <Math formula="\tilde{A}" /> 和 <Math formula="\tilde{B}" /> 的值。
          </div>
        </div>
      ),
    },
    {
      title: 'Bookkeeping 计算开销',
      summary: (
        <span>
          背景：针对所有{' '}
          <Math formula="c \in \{0,1\}^{\lceil \log m \rceil}" />，证明者需预先计算
          <Math formula="\tilde{A}(r \| \cdot)" /> 与 <Math formula="\tilde{B}(\cdot \| r')" /> 以执行协议。
        </span>
      ),
      detail: (
        <div className="text-sm text-slate-700">
          <div className="text-slate-600">
            背景：针对所有 <Math formula="c \in \{0,1\}^{\lceil \log m \rceil}" />，证明者需预先计算
            <Math formula="\tilde{A}(r \| \cdot)" /> 与 <Math formula="\tilde{B}(\cdot \| r')" />。
          </div>
          <div className="mt-3 text-slate-600">传统方法（记忆法 / Memorization Method）：</div>
          <div className="mt-3 flex justify-center">
            <Math
              display
              formula="\tilde{A}(r_{1}, \cdots, r_{i}, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c) = (1 -r_i) \tilde{A}(r_1,\cdots ,r_{i-1},0,b_{i+1},\cdots, b_{\lceil \log n\rceil}\| c) + r_i \tilde{A}(r_{1}, \cdots, r_{i-1}, 1, b_{i+1}, \cdots, b_{\lceil \log n\rceil} \| c)"
            />
          </div>
          <div className="mt-3 text-slate-600">
            单次计算开销：<Math formula="\approx 2^{\lceil \log n \rceil + 1}" /> 次乘法 +
            <Math formula="2^{\lceil \log n \rceil}" /> 次加法。
          </div>
          <div className="mt-3 text-slate-600">
            总体计算开销：有限域乘法{' '}
            <Math formula="2^{\lceil \log n \rceil + \lceil \log m \rceil + 1}" /> 次；有限域加法{' '}
            <Math formula="2^{\lceil \log n \rceil + \lceil \log m \rceil}" /> 次。
          </div>
          <div className="mt-3 text-sm font-semibold text-slate-800">
            结论：传统方法复杂度随矩阵规模线性增长，是大模型证明的主要性能瓶颈。
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideLayout title="Thaler 矩阵乘法协议" footerDate="2026年1月">
      <div className="relative flex h-full flex-col justify-between text-slate-700">
        {cards.map((card, idx) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-base shadow-sm"
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="text-base font-semibold text-slate-900">{card.title}</div>
            <div className="mt-2 text-slate-600">{card.summary}</div>
          </div>
        ))}

        {activeIndex !== null && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
              <div className="mt-4 text-base">{cards[activeIndex].detail}</div>
            </div>
          </div>
        )}
      </div>
    </SlideLayout>
  );
};

export default ThalerSumcheckSlide;
