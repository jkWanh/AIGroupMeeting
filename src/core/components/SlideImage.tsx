import { useState } from 'react';

export type SlideImageProps = {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  /** Override the default image height class */
  heightClass?: string;
};

/**
 * Slide image with caption and hover-to-zoom.
 *
 * When the user hovers the image a larger version is shown in a
 * centered overlay for readability.
 */
const SlideImage = ({
  src,
  alt,
  caption,
  subcaption,
  heightClass = 'h-60',
}: SlideImageProps) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsZoomed(true)}
      onMouseLeave={() => setIsZoomed(false)}
    >
      <img src={src} alt={alt} className={`${heightClass} w-full object-contain`} />
      {caption && (
        <div className="mt-3 text-sm text-slate-600 text-center">{caption}</div>
      )}
      {subcaption && (
        <div className="mt-2 text-sm text-slate-600 text-center">{subcaption}</div>
      )}
      {isZoomed && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            className="max-h-[50vh] max-w-[50vw] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

export default SlideImage;
