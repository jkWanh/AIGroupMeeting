import React from 'react';
import SlideLayout from '../components/SlideLayout';

export type ThanksSlideProps = {
  title?: string;
  subtitle?: React.ReactNode;
  date?: string;
};

/**
 * Template: Thank-you / end page.
 *
 * ```md
 * ## 致谢页
 * - type: thanks
 * - title: 谢谢
 * ```
 */
const ThanksSlide = ({
  title = '谢谢',
  subtitle,
  date,
}: ThanksSlideProps) => (
  <SlideLayout
    title={title}
    subtitle={subtitle}
    headerAlign="center"
    centerHeader
    footerDate={date}
  >
    <></>
  </SlideLayout>
);

export default ThanksSlide;
