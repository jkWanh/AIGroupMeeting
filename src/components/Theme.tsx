import React from 'react';
import { motion } from 'framer-motion';
import 'katex/dist/katex.min.css';
import { useEffect, useRef } from 'react';

// 1. 通用数学公式组件
export const Math = ({ formula, display = false }: { formula: string; display?: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) {
      import('katex').then((katex) => {
        katex.default.render(formula, ref.current!, {
          throwOnError: false,
          displayMode: display,
        });
      });
    }
  }, [formula]);
  return <span ref={ref} />;
};

// 2. 幻灯片容器布局 (支持 Glassmorphism)
type SlideLayoutProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  headerAlign?: 'left' | 'center';
  centerHeader?: boolean;
  backgroundImage?: string;
  backgroundOpacity?: number;
  backgroundPosition?: string;
  backgroundElements?: React.ReactNode;
  footerDate?: string;
  references?: React.ReactNode;
};

export const SlideLayout = ({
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
  <div className="relative flex h-full w-full max-w-6xl mx-auto flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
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
      <div className="pointer-events-none absolute inset-0">
        {backgroundElements}
      </div>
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
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[2.7rem] font-semibold text-slate-900 tracking-tight leading-tight"
        >
          {title}
        </motion.h1>
        {subtitle && <p className="text-lg text-slate-700 mt-3">{subtitle}</p>}
        <div className={`h-[3px] w-20 bg-teal-600 mt-4 ${headerAlign === 'center' ? 'mx-auto' : ''}`} />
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
            <details className="relative rounded-md border border-slate-200 bg-white px-3 py-2">
              <summary className="cursor-pointer select-none text-slate-600">References</summary>
              <div className="pointer-events-none absolute bottom-full right-0 mb-3 w-[420px] rounded-xl border border-slate-200 bg-white/95 p-4 text-xs text-slate-500 shadow-[0_18px_50px_rgba(15,23,42,0.12)]">
                {references ?? '暂无引用'}
              </div>
            </details>
          </div>
        </footer>
      )}
    </div>
  </div>
);

// 3. 科技感卡片组件
export const Card = ({ title, children, className = "" }: any) => (
  <div
    className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
  >
    {title && (
      <h3 className="text-slate-900 font-semibold mb-4 flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-blue-700" /> {title}
      </h3>
    )}
    {children}
  </div>
);
