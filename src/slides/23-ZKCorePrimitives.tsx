import { SlideLayout } from '../components/Theme';
import SlideImage from './SlideImage';
import conceptImg from '../assets/slides/concept-2.png';

const ZKCorePrimitivesSlide = () => (
  <SlideLayout title="ZK 原语" subtitle="ZK Core Primitives" footerDate="2026年1月">
    <div className="flex h-full items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SlideImage src={conceptImg} alt="ZK core primitives" />
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default ZKCorePrimitivesSlide;
