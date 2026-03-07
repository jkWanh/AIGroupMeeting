import React from 'react';

// ── Opening ─────────────────────────────────────────────────────────
import TitleSlide from './Title';
import AgendaSlide from './Agenda';

// ── Chapter 1: ZKML 的演进与时代局限 ────────────────────────────────
import Chapter1Slide from './Chapter1';
import GlobalRoadmapSlide from './GlobalRoadmap';
import InterludeZk4DTSlide from './InterludeZk4DT';
import DecisionTreeZKPSlide from './DecisionTreeZKP';
import LookupArgumentsSlide from './LookupArguments';
import InterludeZk4CNNSlide from './InterludeZk4CNN';
import VCNNsSlide from './vCNN';
import ZENSlide from './ZEN';
import ZkCNNSlide from './zkCNN';
import InterludeZk4LargeNNSlide from './InterludeZk4LargeNN';
import MystiqueSlide from './Mystique';
import ScalingUpSlide from './ScalingUp';
import ZENOSlide from './ZENO';
import InterludePart1SummarySlide from './InterludePart1Summary';
import LimitationNonlinearSlide from './LimitationNonlinear';
import LimitationMemorySlide from './LimitationMemory';
import LimitationCommSlide from './LimitationComm';

// ── Chapter 2: ZK4LLM 的原语、工作流与挑战 ──────────────────────────
import Chapter2Slide from './Chapter2';
import InterludeZKPrimitivesSlide from './InterludeZKPrimitives';
import ConceptMappingSlide from './ConceptMapping';
import ZKCorePrimitivesSlide from './ZKCorePrimitives';
import WitnessDataSlide from './WitnessData';
import CommitmentSlide from './Commitment';
import ConstraintsSlide from './Constraints';
import ProtocolSlide from './Protocol';
import InterludeZKGPTWorkflowSlide from './InterludeZKGPTWorkflow';
import ZKGPTWorkflowSlide from './ZKGPTWorkflow';
import InterludeZK4LLMChallengesSlide from './InterludeZK4LLMChallenges';
import ZKMLSlide from './ZKML';
import ScalableZKSlide from './ScalableZK';
import ExtensibleZKFrameworkSlide from './ExtensibleZKFramework';
import ZKLLMSlide from './zkLLM';
import ZK4LLMComparisonSlide from './ZK4LLMComparison';

// ── Chapter 3: zkGPT 核心技术 ───────────────────────────────────────
import Chapter3Slide from './Chapter3';
import ZKGPTOverviewSlide from './ZKGPTOverview';
import InterludeMatrixProofSlide from './InterludeMatrixProof';
import ThalerSumcheckSlide from './ThalerSumcheck';
import BookkeepingOptimizationSlide from './BookkeepingOptimization';
import SparsitySkipSlide from './SparsitySkip';
import PrecomputeMultiplicationSlide from './PrecomputeMultiplication';
import InterludeConstraintFusionSlide from './InterludeConstraintFusion';
import WhyLookupSlide from './WhyLookup';
import LassoVsLookupSlide from './LassoVsLookup';
import LLMConstraintsSlide from './LLMConstraints';
import ConstraintClassificationSlide from './ConstraintClassification';
import ConstraintFusionRulesSlide from './ConstraintFusionRules';
import ConstraintAfterMergingSlide from './ConstraintAfterMerging';
import InterludeCircuitCompressionSlide from './InterludeCircuitCompression';
import CircuitSqueezeSlide from './CircuitSqueeze';
import ZeroCostSqueezeSlide from './ZeroCostSqueeze';
import BatchedMatrixProofSlide from './BatchedMatrixProof';

// ── Chapter 4: 性能验证与未来 ───────────────────────────────────────
import Chapter4Slide from './Chapter4';
import InterludePart4ExperimentsSlide from './InterludePart4Experiments';
import LinearPerformanceSlide from './LinearPerformance';
import EndToEndPerformanceSlide from './EndToEndPerformance';
import InterludePart4FutureSlide from './InterludePart4Future';
import FutureZKLLMSlide from './FutureZKLLM';

// ── Closing ─────────────────────────────────────────────────────────
import ThanksSlide from './Thanks';

/*
 * Chapter-based slide registry.
 *
 * To add/remove/reorder slides, edit the chapter arrays below.
 * chapterStarts is computed automatically — no manual index tracking.
 *
 * Adding a new slide:
 *   1. Create MyNewSlide.tsx in src/slides/
 *   2. Import it above (in the matching chapter section)
 *   3. Add <MyNewSlide key="..." /> to the chapter array
 *   Done. No renaming, no re-numbering.
 */

const opening: React.ReactNode[] = [
  <TitleSlide key="title" />,
  <AgendaSlide key="agenda" />,
];

const ch1: React.ReactNode[] = [
  <Chapter1Slide key="ch1" />,
  <GlobalRoadmapSlide key="global-roadmap" />,
  <InterludeZk4DTSlide key="interlude-zk4dt" />,
  <DecisionTreeZKPSlide key="decision-tree-zkp" />,
  <LookupArgumentsSlide key="lookup-arguments" />,
  <InterludeZk4CNNSlide key="interlude-zk4cnn" />,
  <VCNNsSlide key="vcnn" />,
  <ZENSlide key="zen" />,
  <ZkCNNSlide key="zkcnn" />,
  <InterludeZk4LargeNNSlide key="interlude-zk4large-nn" />,
  <MystiqueSlide key="mystique" />,
  <ScalingUpSlide key="scaling-up" />,
  <ZENOSlide key="zeno" />,
  <InterludePart1SummarySlide key="interlude-part1-summary" />,
  <LimitationNonlinearSlide key="limitation-nonlinear" />,
  <LimitationMemorySlide key="limitation-memory" />,
  <LimitationCommSlide key="limitation-comm" />,
];

const ch2: React.ReactNode[] = [
  <Chapter2Slide key="ch2" />,
  <InterludeZKPrimitivesSlide key="interlude-zk-primitives" />,
  <ConceptMappingSlide key="concept-mapping" />,
  <ZKCorePrimitivesSlide key="zk-core-primitives" />,
  <WitnessDataSlide key="witness-data" />,
  <CommitmentSlide key="commitment" />,
  <ConstraintsSlide key="constraints" />,
  <ProtocolSlide key="protocol" />,
  <InterludeZKGPTWorkflowSlide key="interlude-zkgpt-workflow" />,
  <ZKGPTWorkflowSlide key="zkgpt-workflow" />,
  <InterludeZK4LLMChallengesSlide key="interlude-zk4llm-challenges" />,
  <ZKMLSlide key="zkml" />,
  <ScalableZKSlide key="scalable-zk" />,
  <ExtensibleZKFrameworkSlide key="extensible-zk-framework" />,
  <ZKLLMSlide key="zkllm" />,
  <ZK4LLMComparisonSlide key="zk4llm-comparison" />,
];

const ch3: React.ReactNode[] = [
  <Chapter3Slide key="ch3" />,
  <ZKGPTOverviewSlide key="zkgpt-overview" />,
  <InterludeMatrixProofSlide key="interlude-matrix-proof" />,
  <ThalerSumcheckSlide key="thaler-sumcheck" />,
  <BookkeepingOptimizationSlide key="bookkeeping-optimization" />,
  <SparsitySkipSlide key="sparsity-skip" />,
  <PrecomputeMultiplicationSlide key="precompute-multiplication" />,
  <InterludeConstraintFusionSlide key="interlude-constraint-fusion" />,
  <WhyLookupSlide key="why-lookup" />,
  <LassoVsLookupSlide key="lasso-vs-lookup" />,
  <LLMConstraintsSlide key="llm-constraints" />,
  <ConstraintClassificationSlide key="constraint-classification" />,
  <ConstraintFusionRulesSlide key="constraint-fusion-rules" />,
  <ConstraintAfterMergingSlide key="constraint-after-merging" />,
  <InterludeCircuitCompressionSlide key="interlude-circuit-compression" />,
  <CircuitSqueezeSlide key="circuit-squeeze" />,
  <ZeroCostSqueezeSlide key="zero-cost-squeeze" />,
  <BatchedMatrixProofSlide key="batched-matrix-proof" />,
];

const ch4: React.ReactNode[] = [
  <Chapter4Slide key="ch4" />,
  <InterludePart4ExperimentsSlide key="interlude-part4-experiments" />,
  <LinearPerformanceSlide key="linear-performance" />,
  <EndToEndPerformanceSlide key="end-to-end-performance" />,
  <InterludePart4FutureSlide key="interlude-part4-future" />,
  <FutureZKLLMSlide key="future-zkllm" />,
];

const closing: React.ReactNode[] = [
  <ThanksSlide key="thanks" />,
];

// ── Auto-computed exports ───────────────────────────────────────────

const chapters = [opening, ch1, ch2, ch3, ch4, closing];

export const chapterStarts: number[] = [];
let offset = 0;
for (const chapter of chapters) {
  chapterStarts.push(offset);
  offset += chapter.length;
}

export const slides: React.ReactNode[] = chapters.flat();
