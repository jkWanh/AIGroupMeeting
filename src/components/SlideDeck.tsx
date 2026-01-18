import React, { useCallback, useEffect, useMemo, useState } from 'react';

type SlideDeckProps = {
  children: React.ReactNode | React.ReactNode[];
  chapterStarts?: number[];
};

const SlideDeck = ({ children, chapterStarts }: SlideDeckProps) => {
  const slides = useMemo(() => React.Children.toArray(children), [children]);
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const maxIndex = Math.max(0, slides.length - 1);
  const normalizedChapterStarts = useMemo(() => {
    const raw = Array.isArray(chapterStarts) ? chapterStarts : [0];
    const unique = Array.from(new Set(raw))
      .map((value) => Math.max(0, Math.min(maxIndex, Math.floor(value))))
      .sort((a, b) => a - b);
    if (unique[0] !== 0) {
      unique.unshift(0);
    }
    return unique;
  }, [chapterStarts, maxIndex]);

  const getChapterIndex = useCallback(
    (slideIndex: number) => {
      let current = 0;
      for (let i = 0; i < normalizedChapterStarts.length; i += 1) {
        if (normalizedChapterStarts[i] <= slideIndex) {
          current = i;
        } else {
          break;
        }
      }
      return current;
    },
    [normalizedChapterStarts]
  );
  const goPrev = useCallback(() => {
    setIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex]);

  const goPrevChapter = useCallback(() => {
    setIndex((prev) => {
      const currentIdx = getChapterIndex(prev);
      if (currentIdx <= 0) return prev;
      return normalizedChapterStarts[currentIdx - 1];
    });
  }, [getChapterIndex, normalizedChapterStarts]);

  const goNextChapter = useCallback(() => {
    setIndex((prev) => {
      const currentIdx = getChapterIndex(prev);
      if (currentIdx >= normalizedChapterStarts.length - 1) return prev;
      return normalizedChapterStarts[currentIdx + 1];
    });
  }, [getChapterIndex, normalizedChapterStarts]);

  useEffect(() => {
    const updateScale = () => {
      const baseWidth = 1600;
      const baseHeight = 900;
      const nextScale = Math.min(window.innerWidth / baseWidth, window.innerHeight / baseHeight);
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        goNext();
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goPrev();
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        goPrevChapter();
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        goNextChapter();
      }
      if (event.key === 'Home') {
        event.preventDefault();
        setIndex(0);
      }
      if (event.key === 'End') {
        event.preventDefault();
        setIndex(maxIndex);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, goPrevChapter, goNextChapter, maxIndex]);

  const topoSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900" fill="none" stroke="%230f172a" stroke-opacity="0.08" stroke-width="1.2">
      <path d="M-50 120 C 120 40 260 200 420 140 C 540 100 700 40 950 160" />
      <path d="M-50 220 C 80 140 240 260 380 220 C 540 170 700 160 950 260" />
      <path d="M-50 340 C 120 260 260 380 420 320 C 560 260 720 260 950 360" />
      <path d="M-50 480 C 120 400 280 520 420 460 C 560 400 720 400 950 520" />
      <path d="M-50 620 C 120 540 280 660 420 600 C 560 540 720 540 950 660" />
      <path d="M-50 760 C 120 680 280 800 420 740 C 560 680 720 680 950 800" />
    </svg>`
  );

  const progress = slides.length === 0 ? 0 : (index + 1) / slides.length;

  return (
    <div
      className="relative h-screen w-screen bg-slate-100 text-slate-900"
      style={{ ['--slide-progress' as string]: `${progress * 100}%` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url("data:image/svg+xml,${topoSvg}")`,
          backgroundSize: '720px 720px',
          backgroundPosition: 'center',
        }}
      />
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className="h-[900px] w-[1600px] origin-center"
          style={{ transform: `scale(${scale})` }}
        >
          <div className="h-full w-full p-8 sm:p-12">
            <div className="h-full w-full">{slides[index] ?? null}</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 flex flex-col items-end gap-3">
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={goPrevChapter}
            className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
            aria-label="上一章"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={goNextChapter}
            className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
            aria-label="下一章"
          >
            ↓
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
            aria-label="上一页"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
            aria-label="下一页"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 left-8 text-sm text-slate-500">
        {slides.length === 0 ? '0 / 0' : `${index + 1} / ${slides.length}`}
      </div>

    </div>
  );
};

export default SlideDeck;
