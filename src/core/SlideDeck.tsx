import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { slide, topoSvg } from './theme';

export type SlideDeckProps = {
  children: React.ReactNode | React.ReactNode[];
  /** Slide indices where each chapter starts (used for ↑/↓ navigation) */
  chapterStarts?: number[];
};

/**
 * Presentation engine — manages slide index, scaling, keyboard / button
 * navigation, and the background texture.
 *
 * Wrap all your slides as direct children:
 *
 * ```tsx
 * <SlideDeck chapterStarts={[0, 5, 12]}>
 *   <TitleSlide … />
 *   <AgendaSlide … />
 *   …
 * </SlideDeck>
 * ```
 *
 * **Keyboard shortcuts**
 * | Key | Action |
 * |-----|--------|
 * | → / Space / PageDown | Next slide |
 * | ← / PageUp | Previous slide |
 * | ↓ | Next chapter |
 * | ↑ | Previous chapter |
 * | Home | First slide |
 * | End | Last slide |
 */
const SlideDeck = ({ children, chapterStarts }: SlideDeckProps) => {
  const slides = useMemo(() => React.Children.toArray(children), [children]);
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const maxIndex = Math.max(0, slides.length - 1);

  const normalizedChapterStarts = useMemo(() => {
    const raw = Array.isArray(chapterStarts) ? chapterStarts : [0];
    const unique = Array.from(new Set(raw))
      .map((v) => Math.max(0, Math.min(maxIndex, Math.floor(v))))
      .sort((a, b) => a - b);
    if (unique[0] !== 0) unique.unshift(0);
    return unique;
  }, [chapterStarts, maxIndex]);

  const getChapterIndex = useCallback(
    (slideIndex: number) => {
      let current = 0;
      for (let i = 0; i < normalizedChapterStarts.length; i += 1) {
        if (normalizedChapterStarts[i] <= slideIndex) current = i;
        else break;
      }
      return current;
    },
    [normalizedChapterStarts],
  );

  const goPrev = useCallback(() => setIndex((p) => Math.max(0, p - 1)), []);
  const goNext = useCallback(() => setIndex((p) => Math.min(maxIndex, p + 1)), [maxIndex]);

  const goPrevChapter = useCallback(() => {
    setIndex((prev) => {
      const ci = getChapterIndex(prev);
      return ci <= 0 ? prev : normalizedChapterStarts[ci - 1];
    });
  }, [getChapterIndex, normalizedChapterStarts]);

  const goNextChapter = useCallback(() => {
    setIndex((prev) => {
      const ci = getChapterIndex(prev);
      return ci >= normalizedChapterStarts.length - 1
        ? prev
        : normalizedChapterStarts[ci + 1];
    });
  }, [getChapterIndex, normalizedChapterStarts]);

  useEffect(() => {
    const update = () => {
      const s = Math.min(
        window.innerWidth / slide.width,
        window.innerHeight / slide.height,
      );
      setScale(s);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        goPrevChapter();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        goNextChapter();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setIndex(maxIndex);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, goPrevChapter, goNextChapter, maxIndex]);

  const progress = slides.length === 0 ? 0 : (index + 1) / slides.length;

  return (
    <div
      className="relative h-screen w-screen bg-slate-100 text-slate-900"
      style={{ ['--slide-progress' as string]: `${progress * 100}%` }}
    >
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url("data:image/svg+xml,${topoSvg}")`,
          backgroundSize: '720px 720px',
          backgroundPosition: 'center',
        }}
      />

      {/* Slide viewport */}
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className={`h-[${slide.height}px] w-[${slide.width}px] origin-center`}
          style={{
            width: slide.width,
            height: slide.height,
            transform: `scale(${scale})`,
          }}
        >
          <div className="h-full w-full p-8 sm:p-12">
            <div className="h-full w-full">{slides[index] ?? null}</div>
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="absolute bottom-6 right-8 flex flex-col items-end gap-3">
        <div className="flex flex-col items-center gap-2">
          <NavButton label="↑" aria="上一章" onClick={goPrevChapter} />
          <NavButton label="↓" aria="下一章" onClick={goNextChapter} />
        </div>
        <div className="flex items-center gap-3">
          <NavButton label="← Prev" aria="上一页" onClick={goPrev} />
          <NavButton label="Next →" aria="下一页" onClick={goNext} />
        </div>
      </div>

      {/* Page counter */}
      <div className="absolute bottom-6 left-8 text-sm text-slate-500">
        {slides.length === 0 ? '0 / 0' : `${index + 1} / ${slides.length}`}
      </div>
    </div>
  );
};

const NavButton = ({
  label,
  aria,
  onClick,
}: {
  label: string;
  aria: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
    aria-label={aria}
  >
    {label}
  </button>
);

export default SlideDeck;
