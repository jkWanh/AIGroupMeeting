import React from 'react';

// ── Opening ─────────────────────────────────────────────────────────
import Title from './Title';
import Agenda from './Agenda';

// ── Chapter 1: 引言与背景 ───────────────────────────────────────────
import Chapter1 from './Chapter1';
import InterludeDilemma from './InterludeDilemma';
import ZKLimitations from './ZKLimitations';
import InterludeZkLLM from './InterludeZkLLM';
import TransformerZKPMap from './TransformerZKPMap';
import ZkLLMMilestone from './ZkLLMMilestone';

// ── Chapter 2: 核心组件：tlookup ────────────────────────────────────
import Chapter2 from './Chapter2';
import InterludeNonArithmetic from './InterludeNonArithmetic';
import LookupArgBackground from './LookupArgBackground';
import TlookupIntuition from './TlookupIntuition';
import ParallelSumcheck from './ParallelSumcheck';
import TlookupProtocol from './TlookupProtocol';
import ReLUSplitOptimization from './ReLUSplitOptimization';
import GELUHandling from './GELUHandling';

// ── Chapter 3: 核心组件：zkAttn ─────────────────────────────────────
import Chapter3 from './Chapter3';
import AttentionReview from './AttentionReview';
import InterludeSoftmax from './InterludeSoftmax';
import ShiftInvariance from './ShiftInvariance';
import ExpHomomorphism from './ExpHomomorphism';
import ZkAttnPipeline from './ZkAttnPipeline';

// ── Chapter 4: 工程优化与实验分析 ───────────────────────────────────
import Chapter4 from './Chapter4';
import InterludeEngineering from './InterludeEngineering';
import ThreeOptimizations from './ThreeOptimizations';
import ComponentBreakdown from './ComponentBreakdown';
import PerformanceComparison from './PerformanceComparison';
import ComparisonTable from './ComparisonTable';
import BenchmarkResults from './BenchmarkResults';
import ErrorAnalysis from './ErrorAnalysis';
import FutureWork from './FutureWork';

// ── Closing ─────────────────────────────────────────────────────────
import TakeawaysSummary from './TakeawaysSummary';
import Thanks from './Thanks';

/*
 * Slide registry — chapter-based organization.
 *
 * Adding a new slide:
 *   1. Create MySlide.tsx
 *   2. Import it above (in the matching chapter section)
 *   3. Add <MySlide key="..." /> to the chapter array below
 *   Done. chapterStarts is auto-computed.
 */

const opening: React.ReactNode[] = [
  <Title key="title" />,
  <Agenda key="agenda" />,
];

const ch1: React.ReactNode[] = [
  <Chapter1 key="ch1" />,
  <InterludeDilemma key="interlude-dilemma" />,
  <ZKLimitations key="zk-limitations" />,
  <InterludeZkLLM key="interlude-zkllm" />,
  <TransformerZKPMap key="transformer-zkp-map" />,
  <ZkLLMMilestone key="zkllm-milestone" />,
];

const ch2: React.ReactNode[] = [
  <Chapter2 key="ch2" />,
  <InterludeNonArithmetic key="interlude-non-arithmetic" />,
  <LookupArgBackground key="lookup-arg-bg" />,
  <TlookupIntuition key="tlookup-intuition" />,
  <ParallelSumcheck key="parallel-sumcheck" />,
  <TlookupProtocol key="tlookup-protocol" />,
  <ReLUSplitOptimization key="relu-split" />,
  <GELUHandling key="gelu-handling" />,
];

const ch3: React.ReactNode[] = [
  <Chapter3 key="ch3" />,
  <AttentionReview key="attention-review" />,
  <InterludeSoftmax key="interlude-softmax" />,
  <ShiftInvariance key="shift-invariance" />,
  <ExpHomomorphism key="exp-homomorphism" />,
  <ZkAttnPipeline key="zkattn-pipeline" />,
];

const ch4: React.ReactNode[] = [
  <Chapter4 key="ch4" />,
  <InterludeEngineering key="interlude-engineering" />,
  <ThreeOptimizations key="three-optimizations" />,
  <ComponentBreakdown key="component-breakdown" />,
  <PerformanceComparison key="performance-comparison" />,
  <ComparisonTable key="comparison-table" />,
  <BenchmarkResults key="benchmark-results" />,
  <ErrorAnalysis key="error-analysis" />,
  <FutureWork key="future-work" />,
];

const closing: React.ReactNode[] = [
  <TakeawaysSummary key="takeaways" />,
  <Thanks key="thanks" />,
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
