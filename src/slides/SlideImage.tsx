import { useState } from 'react';

type SlideImageProps = {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
};

const SlideImage = ({ src, alt, caption, subcaption }: SlideImageProps) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div onMouseEnter={() => setIsZoomed(true)} onMouseLeave={() => setIsZoomed(false)}>
      <img src={src} alt={alt} className="h-60 w-full object-contain" />
      {caption && (
        <div className="mt-3 text-sm text-slate-600 text-center">{caption}</div>
      )}
      {subcaption && (
        <div className="mt-2 text-sm text-slate-600 text-center">{subcaption}</div>
      )}
      {isZoomed && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <img src={src} alt={alt} className="max-h-[50vh] max-w-[50vw] object-contain shadow-2xl" />
        </div>
      )}
    </div>
  );
};

export default SlideImage;
