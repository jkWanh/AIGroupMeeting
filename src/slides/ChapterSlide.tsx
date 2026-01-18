import React from 'react';
import { SlideLayout } from '../components/Theme';

type ChapterSlideProps = {
  number: string;
  title: string;
  subtitle: string;
  footerDate?: string;
};

const ChapterSlide = ({ number, title, subtitle, footerDate = '2026年1月' }: ChapterSlideProps) => (
  <SlideLayout
    title={
      <>
        <span className="block text-base font-semibold tracking-[0.3em] text-slate-500">
          {number}
        </span>
        <span className="mt-3 block">{title}</span>
      </>
    }
    subtitle={subtitle}
    headerAlign="center"
    centerHeader
    footerDate={footerDate}
  >
    <></>
  </SlideLayout>
);

export default ChapterSlide;
