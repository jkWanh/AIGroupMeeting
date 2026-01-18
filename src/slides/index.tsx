import React from 'react';
import TitleSlide from './01-Title';
import AgendaSlide from './02-Agenda';
import Chapter1Slide from './03-Chapter1';
import GlobalRoadmapSlide from './04-GlobalRoadmap';
import InterludeZk4DTSlide from './05-InterludeZk4DT';
import DecisionTreeZKPSlide from './06-DecisionTreeZKP';
import LookupArgumentsSlide from './07-LookupArguments';
import InterludeZk4CNNSlide from './08-InterludeZk4CNN';
import VCNNsSlide from './09-vCNN';
import ZENSlide from './10-ZEN';
import ZkCNNSlide from './11-zkCNN';
import InterludeZk4LargeNNSlide from './12-InterludeZk4LargeNN';
import MystiqueSlide from './13-Mystique';
import ScalingUpSlide from './14-ScalingUp';
import ZENOSlide from './15-ZENO';
import InterludePart1SummarySlide from './16-InterludePart1Summary';
import LimitationNonlinearSlide from './17-LimitationNonlinear';
import LimitationMemorySlide from './18-LimitationMemory';
import LimitationCommSlide from './19-LimitationComm';
import Chapter2Slide from './20-Chapter2';
import InterludeZKPrimitivesSlide from './21-InterludeZKPrimitives';
import ConceptMappingSlide from './22-ConceptMapping';
import ZKCorePrimitivesSlide from './23-ZKCorePrimitives';
import WitnessDataSlide from './24-WitnessData';
import CommitmentSlide from './25-Commitment';
import ConstraintsSlide from './26-Constraints';
import ProtocolSlide from './27-Protocol';
import InterludeZKGPTWorkflowSlide from './28-InterludeZKGPTWorkflow';
import ZKGPTWorkflowSlide from './29-ZKGPTWorkflow';
import InterludeZK4LLMChallengesSlide from './30-InterludeZK4LLMChallenges';
import ZKMLSlide from './31-ZKML';
import ScalableZKSlide from './32-ScalableZK';
import ExtensibleZKFrameworkSlide from './33-ExtensibleZKFramework';
import ZKLLMSlide from './34-zkLLM';
import ZK4LLMComparisonSlide from './35-ZK4LLMComparison';
import Chapter3Slide from './36-Chapter3';
import ZKGPTOverviewSlide from './37-ZKGPTOverview';
import InterludeMatrixProofSlide from './38-InterludeMatrixProof';
import ThalerSumcheckSlide from './39-ThalerSumcheck';
import BookkeepingOptimizationSlide from './40-BookkeepingOptimization';
import SparsitySkipSlide from './41-SparsitySkip';
import PrecomputeMultiplicationSlide from './42-PrecomputeMultiplication';
import InterludeConstraintFusionSlide from './43-InterludeConstraintFusion';
import WhyLookupSlide from './44-WhyLookup';
import LassoVsLookupSlide from './45-LassoVsLookup';
import LLMConstraintsSlide from './46-LLMConstraints';
import ConstraintClassificationSlide from './47-ConstraintClassification';
import ConstraintFusionRulesSlide from './48-ConstraintFusionRules';
import ConstraintAfterMergingSlide from './49-ConstraintAfterMerging';
import InterludeCircuitCompressionSlide from './50-InterludeCircuitCompression';
import CircuitSqueezeSlide from './51-CircuitSqueeze';
import ZeroCostSqueezeSlide from './52-ZeroCostSqueeze';
import BatchedMatrixProofSlide from './53-BatchedMatrixProof';
import Chapter4Slide from './54-Chapter4';
import InterludePart4ExperimentsSlide from './55-InterludePart4Experiments';
import LinearPerformanceSlide from './56-LinearPerformance';
import EndToEndPerformanceSlide from './57-EndToEndPerformance';
import InterludePart4FutureSlide from './58-InterludePart4Future';
import FutureZKLLMSlide from './59-FutureZKLLM';
import ThanksSlide from './60-Thanks';

export const chapterStarts = [0, 2, 19, 35, 53, 59];

export const slides: React.ReactNode[] = [
  <TitleSlide key="title" />,
  <AgendaSlide key="agenda" />,
  <Chapter1Slide key="chapter-1" />,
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
  <Chapter2Slide key="chapter-2" />,
  <InterludeZKPrimitivesSlide key="interlude-zk-primitives" />,
  <ConceptMappingSlide key="concept-mapping" />,
  <ZKCorePrimitivesSlide key="zk-core-primitives" />,
  <WitnessDataSlide key="witness-data" />,
  <CommitmentSlide key="commitment" />,
  <ConstraintsSlide key="constraints" />,
  <ProtocolSlide key="protocol" />,
  <InterludeZKGPTWorkflowSlide key="interlude-zkgpt-workflow" />,
  <ZKGPTWorkflowSlide key="zkppt-workflow" />,
  <InterludeZK4LLMChallengesSlide key="interlude-zk4llm-challenges" />,
  <ZKMLSlide key="zkml" />,
  <ScalableZKSlide key="scalable-zk" />,
  <ExtensibleZKFrameworkSlide key="extensible-zk-framework" />,
  <ZKLLMSlide key="zkllm" />,
  <ZK4LLMComparisonSlide key="zk4llm-comparison" />,
  <Chapter3Slide key="chapter-3" />,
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
  <Chapter4Slide key="chapter-4" />,
  <InterludePart4ExperimentsSlide key="interlude-part4-experiments" />,
  <LinearPerformanceSlide key="linear-performance" />,
  <EndToEndPerformanceSlide key="end-to-end-performance" />,
  <InterludePart4FutureSlide key="interlude-part4-future" />,
  <FutureZKLLMSlide key="future-zkllm" />,
  <ThanksSlide key="thanks" />,
];
