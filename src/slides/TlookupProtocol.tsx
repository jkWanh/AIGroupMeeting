import { ContentSplitSlide, Mermaid, Math, InfoCardGrid } from '../core';

const protocolChart = `sequenceDiagram
    participant P as Prover
    participant V as Verifier
    Note over P: 已知秘密张量 S ∈ F^D
    P->>P: 计算 m = m(S, T)
    P->>V: ⟦S⟧ ← Commit(S), ⟦m⟧ ← Commit(m)
    V->>P: β ∼ F (随机挑战)
    P->>P: A ← (β + S)⁻¹, B ← (β + T)⁻¹
    P->>V: ⟦A⟧ ← Commit(A), ⟦B⟧ ← Commit(B)
    P->>V: Sumcheck 证明 (Eq.14)
    V->>V: 验证 Sumcheck + ProveEval
    Note over P,V: Prover: O(D) | Verifier: O(log D)`;

const TlookupProtocol = () => (
  <ContentSplitSlide
    title="tlookup 完整协议（Protocol 1）"
    subtitle="Full Protocol: Setup, Prep, Prove"
    ratio="1fr_1fr"
    left={
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <Mermaid chart={protocolChart} className="text-xs" />
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
          <strong className="text-slate-900">零渐进开销</strong>：
          tlookup 的 Prover 时间和内存复杂度均为 <Math formula="O(D)" />，
          与「不做任何查表验证」的基线一致。
          证明大小为 <Math formula="O(\sqrt{D})" />（Hyrax commitment）。
        </div>
        <InfoCardGrid
          items={[
            {
              icon: '🔧',
              title: 'Setup（一次性）',
              summary: <>Commit 公开表 T（无需隐藏）</>,
              detail: <>⟦T⟧ ← Commit(T; 0)。查找表 T 对双方公开，setup 只需执行一次，可预计算。</>,
            },
            {
              icon: '📝',
              title: 'Prep（每次推理）',
              summary: <>Prover 计算 m 并提交承诺</>,
              detail: <>Prover 通过简单计数在 O(D) 时间内构造 m，然后提交 ⟦S⟧ 和 ⟦m⟧ 的 Pedersen 承诺。</>,
            },
            {
              icon: '✅',
              title: 'Prove（交互式）',
              summary: <>挑战 β → Sumcheck → ProveEval</>,
              detail: <>Verifier 发送随机挑战 β；Prover 计算辅助向量 A、B 并运行 Sumcheck 协议证明三个等式（Eq.14）；最后通过 ProveEval 验证承诺上的求值声明。</>,
            },
          ]}
          columns={3}
        />
      </>
    }
    date="2026年3月"
    references='Sun et al. Protocol 1, §4, CCS 2024.'
  />
);

export default TlookupProtocol;
