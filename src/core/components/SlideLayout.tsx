import React from 'react';
import { motion } from 'framer-motion';
import { animation, cls } from '../theme';

export type SlideLayoutProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  /** Header text alignment */
  headerAlign?: 'left' | 'center';
  /** When true the header expands to fill the slide (title-only pages) */
  centerHeader?: boolean;
  /** Optional background image URL */
  backgroundImage?: string;
  backgroundOpacity?: number;
  backgroundPosition?: string;
  /** Arbitrary background decorations */
  backgroundElements?: React.ReactNode;
  /** Date string shown in the footer */
  footerDate?: string;
  /** Reference / citation content shown on hover */
  references?: React.ReactNode;
};

/**
 * Base slide container used by every slide.
 *
 * Provides:
 * - Rounded card with subtle shadow
 * - Animated title + optional subtitle
 * - Accent bar under the header
 * - Footer with progress bar, date, and collapsible references
 */
const SlideLayout = ({
  title,
  subtitle,
  children,
  headerAlign = 'left',
  centerHeader = false,
  backgroundImage,
  backgroundOpacity = 0.2,
  backgroundPosition = 'right center',
  backgroundElements,
  footerDate,
  references,
}: SlideLayoutProps) => (
  <div className={cls.slideContainer}>
    {backgroundImage && (
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition,
          backgroundSize: 'contain',
          opacity: backgroundOpacity,
        }}
      />
    )}
    {backgroundElements && (
      <div className="pointer-events-none absolute inset-0">{backgroundElements}</div>
    )}

    <div className="relative z-10 flex h-full w-full flex-col p-12">
      <header
        className={[
          'mb-10 pb-4',
          headerAlign === 'center' ? 'text-center' : '',
          centerHeader ? 'flex flex-grow flex-col justify-center' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <motion.h1
          {...animation.fadeInUp}
          className="text-[2.7rem] font-semibold text-slate-900 tracking-tight leading-tight"
        >
          {title}
        </motion.h1>
        {subtitle && <p className="text-lg text-slate-700 mt-3">{subtitle}</p>}
        <div
          className={`${cls.accentBar} mt-4 ${headerAlign === 'center' ? 'mx-auto' : ''}`}
        />
      </header>

      <main className={`flex-grow text-slate-800 ${centerHeader ? 'hidden' : ''} pb-24`}>
        {children}
      </main>

      {(footerDate || references) && (
        <footer className="absolute bottom-8 left-12 right-12 text-base text-slate-500">
          <div className="mb-2 h-[3px] w-full bg-slate-200/70">
            <div
              className="h-full bg-teal-600 transition-[width] duration-300"
              style={{ width: 'var(--slide-progress, 0%)' }}
            />
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div>{footerDate}</div>
            {references && (
              <details className="relative rounded-md border border-slate-200 bg-white px-3 py-2">
                <summary className="cursor-pointer select-none text-slate-600">
                  References
                </summary>
                <div className="pointer-events-none absolute bottom-full right-0 mb-3 w-[420px] rounded-xl border border-slate-200 bg-white/95 p-4 text-xs text-slate-500 shadow-[0_18px_50px_rgba(15,23,42,0.12)]">
                  {references}
                </div>
              </details>
            )}
          </div>
        </footer>
      )}
    </div>
  </div>
);

export default SlideLayout;
