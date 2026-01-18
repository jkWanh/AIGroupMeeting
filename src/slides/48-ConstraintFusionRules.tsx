import { useState } from 'react';
import { Card, Math } from '../components/Theme';
import SlideWithSummary from './SlideWithSummary';
import SlideImage from './SlideImage';
import mergeRulesImg from '../assets/slides/mergeRules.png';

type RuleCard = {
  title: string;
  summary: string;
  detail: React.ReactNode;
};

const ConstraintFusionRulesSlide = () => {
  const cards: RuleCard[] = [
    {
      title: '收益型合并：Ⅱ 类自合并',
      summary: '减少范围约束数量，不引入额外算术开销。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            Ⅱ 类约束的自合并属于收益型合并。对 Ⅱ 类约束执行合并操作，不仅能减少待证明的范围约束关系数量，
            还不会给算术电路带来额外开销。
          </div>
        </div>
      ),
    },
    {
      title: '收益型合并：Ⅱ 类 + Ⅲ 类',
      summary: '少量平方开销可忽略，收益显著。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>示例约束：</div>
          <Math
            display
            formula="q_{y}=\text{round}\left(\frac{C_{x_{1} x_{2}}}{C_{y}} q_{x_{1}} q_{x_{2}}\right)"
          />
          <Math display formula="q_{z}=\text{round}(\sqrt{q_{y}})" />
          <div>合并后范围约束：</div>
          <Math
            display
            formula="(2 q_{z}-1)^{2} C_{y} \le 4 C_{x_{1} x_{2}} q_{x_{1}} q_{x_{2}} \le (2 q_{z}+1)^{2} C_{y}"
          />
          <div>
            合并引入少量平方运算开销，但相较节省的取整约束证明成本几乎可忽略。
          </div>
        </div>
      ),
    },
    {
      title: '收益型合并：Ⅲ 类与 Ⅱ/Ⅲ 类',
      summary: '平方引入的代价小于取整约束成本。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>示例约束：</div>
          <Math display formula="q_{y}=\text{round}(\sqrt{q_{x}})" />
          <Math
            display
            formula="q_{z}=\text{round}\left(\frac{C_{yy'}}{C_{z} q_{y}} q_{y'}\right)"
          />
          <div>
            其中 <Math formula="C_{yy'}, C_{z}" /> 为整数，且满足{' '}
            <Math formula="\frac{C_{yy'}}{C_{z}} \approx \frac{S_{y} S_{y'}}{S_{z}}" />。
          </div>
          <div>合并后范围约束：</div>
          <Math
            display
            formula="(2 q_{z}-1)^{2} C_{z}^{2} q_{x} \le 4 C_{yy'}^{2} q_{y'}^{2} \le (2 q_{z}+1)^{2} C_{z}^{2} q_{x}"
          />
          <div>
            引入平方运算但收益依旧显著；Ⅲ 类约束之间自合并同属收益型合并。
          </div>
        </div>
      ),
    },
    {
      title: '潜在收益型合并：Ⅰ 类与其它类',
      summary: '不改变取整约束，但为后续合并创造条件。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            Ⅰ 类约束与其他类型约束（Ⅳ 类除外）的合并，以及其他类型约束（Ⅳ 类除外）与 Ⅰ 类约束的合并，
            均属于潜在收益型合并。
          </div>
          <div>
            由于 Ⅰ 类仅包含算术运算，合并不会引入额外逻辑门，也不会改变原有取整约束；虽然无法直接减少取整约束数量，
            但为后续与相邻约束的进一步合并创造条件，可能降低整体复杂度与开销。
          </div>
        </div>
      ),
    },
    {
      title: '非收益型合并：涉及 Ⅳ 类',
      summary: '无法消除取整或引入额外幂运算表。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            与 Ⅳ 类约束的合并操作，以及 Ⅳ 类约束与其他类型约束的合并操作，均属于非收益型合并。
          </div>
          <div>
            其他约束与 Ⅳ 类合并时，查找表查询参数必须为整数，取整操作无法被消除；Ⅳ 类与其他约束合并会导致不同网络层无法复用
            同一幂运算表，产生额外承诺开销，最终降低整体性能。
          </div>
        </div>
      ),
    },
    {
      title: '顺序合并策略',
      summary: '按收益型/潜在收益型持续合并，最终集合一致。',
      detail: (
        <div className="space-y-3 text-sm text-slate-700">
          <div>
            给定一组约束，只要相邻约束的合并属于收益型（P）或潜在收益型（PB），就执行顺序合并。
          </div>
          <div>
            合并过程反复进行，直至不存在可继续合并的收益型约束为止。无论采用何种合并顺序，最终得到的约束集合始终保持一致。
          </div>
        </div>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <SlideWithSummary
      title="约束融合规则"
      subtitle="Constraint merging rules"
      summary="通过判断合并是否收益型/潜在收益型/非收益型，zkGPT 对约束进行顺序合并，减少取整证明成本并保持最终约束集合一致。"
      footerDate="2026年1月"
    >
      <div className="flex h-full flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={mergeRulesImg} alt="Constraint merging rules" />
        </div>

        <div className="relative grid grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Card className="h-full">
                <div className="text-sm font-semibold text-slate-900">{card.title}</div>
                <div className="mt-2 text-xs text-slate-500">{card.summary}</div>
              </Card>
            </div>
          ))}

          {activeIndex !== null && (
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
              <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                <div className="text-lg font-semibold text-slate-900">{cards[activeIndex].title}</div>
                <div className="mt-4 max-h-[70vh] overflow-auto">{cards[activeIndex].detail}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideWithSummary>
  );
};

export default ConstraintFusionRulesSlide;
