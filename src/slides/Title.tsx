import React from 'react';
import { SlideLayout } from '../components/Theme';

const TitleSlide = () => (
  <SlideLayout
    title={
      <>
        面向 Transformer 时代的高性能
        <br />
        零知识证明架构
      </>
    }
    subtitle={
      <span className="block text-base sm:text-lg leading-relaxed">
        High-Performance ZK-Proof Architecture for the Transformer Era
        <span className="mt-4 block text-base text-slate-600">汇报人：王景宽</span>
      </span>
    }
    headerAlign="center"
    centerHeader
    footerDate="2026年1月"
    references='Qu, Wenjie, et al. "zkGPT: An Efficient Non-interactive Zero-knowledge Proof Framework for LLM Inference." USENIX Security 2025.'
  >
    <></>
  </SlideLayout>
);

export default TitleSlide;
