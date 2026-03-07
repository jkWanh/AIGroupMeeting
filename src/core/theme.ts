/**
 * Slide Deck Template System — Design Tokens & Constants
 *
 * All visual constants live here so that every component / template
 * references one source of truth.
 */

export const slide = {
  width: 1600,
  height: 900,
} as const;

export const colors = {
  primary: 'teal-600',
  primaryBg: 'teal-600/10',
  accent: {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', strong: 'text-emerald-600' },
    indigo:  { bg: 'bg-indigo-50',  text: 'text-indigo-700',  strong: 'text-indigo-600' },
    amber:   { bg: 'bg-amber-50',   text: 'text-amber-700',   strong: 'text-amber-600' },
    rose:    { bg: 'bg-rose-50',    text: 'text-rose-700',    strong: 'text-rose-600' },
  },
} as const;

export const cls = {
  card: 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm',
  cardCompact: 'rounded-xl border border-slate-200 bg-white p-4 shadow-sm',
  surface: 'rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm',
  surfaceCompact: 'rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm',
  overlay:
    'pointer-events-none fixed inset-0 z-50 flex items-center justify-center',
  overlayCard:
    'rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.12)]',
  overlayCardLg:
    'rounded-2xl border border-slate-200 bg-white/95 p-8 shadow-[0_24px_60px_rgba(15,23,42,0.12)]',
  iconBox: 'flex items-center justify-center rounded-2xl bg-teal-600/10',
  accentBar: 'h-[3px] w-20 bg-teal-600',
  slideContainer:
    'relative flex h-full w-full max-w-6xl mx-auto flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.08)]',
} as const;

export const animation = {
  fadeInUp: {
    initial: { opacity: 0, y: -14 },
    animate: { opacity: 1, y: 0 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
} as const;

export const topoSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900" fill="none" stroke="%230f172a" stroke-opacity="0.08" stroke-width="1.2">
    <path d="M-50 120 C 120 40 260 200 420 140 C 540 100 700 40 950 160" />
    <path d="M-50 220 C 80 140 240 260 380 220 C 540 170 700 160 950 260" />
    <path d="M-50 340 C 120 260 260 380 420 320 C 560 260 720 260 950 360" />
    <path d="M-50 480 C 120 400 280 520 420 460 C 560 400 720 400 950 520" />
    <path d="M-50 620 C 120 540 280 660 420 600 C 560 540 720 540 950 660" />
    <path d="M-50 760 C 120 680 280 800 420 740 C 560 680 720 680 950 800" />
  </svg>`
);
