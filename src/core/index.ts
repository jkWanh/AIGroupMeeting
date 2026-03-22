/**
 * AI Group Meeting — Slide Template System
 *
 * Public API: import everything from '@/core' (or '../core').
 *
 * Components (basic building blocks):
 *   SlideLayout, Card, Math, SlideImage, SlideVideo,
 *   BentoGrid, InfoCardGrid, SlideTable, Quote, BulletList, CodeBlock
 *
 * Templates (pre-built slide layouts):
 *   TitleSlide, AgendaSlide, ChapterSlide, SectionSlide,
 *   ContentImageCardsSlide, ContentSplitSlide, ContentCenterSlide,
 *   ThanksSlide
 *
 * Navigation:
 *   SlideDeck
 *
 * Theme:
 *   theme tokens — slide, colors, cls, animation, topoSvg
 */

// ── Components ──────────────────────────────────────────────────────
export {
  SlideLayout,
  Card,
  Math,
  SlideImage,
  SlideVideo,
  BentoGrid,
  InfoCardGrid,
  SlideTable,
  Quote,
  BulletList,
  CodeBlock,
  Mermaid,
} from './components';

export type {
  SlideLayoutProps,
  CardProps,
  MathProps,
  SlideImageProps,
  SlideVideoProps,
  BentoGridProps,
  BentoItem,
  InfoCardGridProps,
  InfoCardItem,
  SlideTableProps,
  TableColumn,
  TableRow,
  QuoteProps,
  BulletListProps,
  CodeBlockProps,
  MermaidProps,
} from './components';

// ── Templates ───────────────────────────────────────────────────────
export {
  TitleSlide,
  AgendaSlide,
  ChapterSlide,
  SectionSlide,
  ContentImageCardsSlide,
  ContentSplitSlide,
  ContentCenterSlide,
  ThanksSlide,
} from './templates';

export type {
  TitleSlideProps,
  AgendaSlideProps,
  AgendaItem,
  ChapterSlideProps,
  SectionSlideProps,
  SectionBullet,
  ContentImageCardsSlideProps,
  ContentCard,
  ContentSplitSlideProps,
  ContentCenterSlideProps,
  ThanksSlideProps,
} from './templates';

// ── Navigation ──────────────────────────────────────────────────────
export { default as SlideDeck } from './SlideDeck';
export type { SlideDeckProps } from './SlideDeck';

// ── Theme ───────────────────────────────────────────────────────────
export { slide, colors, cls, animation, topoSvg } from './theme';
