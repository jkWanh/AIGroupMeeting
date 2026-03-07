export type SlideVideoProps = {
  src: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
};

/**
 * Inline video player for slide animations / demos.
 */
const SlideVideo = ({
  src,
  className = '',
  autoPlay = true,
  loop = true,
  muted = true,
  controls = false,
}: SlideVideoProps) => (
  <video
    className={className}
    src={src}
    autoPlay={autoPlay}
    loop={loop}
    muted={muted}
    controls={controls}
    playsInline
  />
);

export default SlideVideo;
