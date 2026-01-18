import React, { useMemo, useState } from 'react';
import { SlideLayout } from '../components/Theme';

type Node = {
  id: string;
  year: number;
  label: string;
  offset?: number;
  labelOffsetY?: number;
};

type Track = {
  id: string;
  name: string;
  icon: React.ReactNode;
  lineClassName: string;
  nodeClassName: string;
  iconClassName: string;
  textClassName: string;
  nodes: Node[];
};

const yearToPercent = (year: number) => ((year - 2020) / 4) * 100;

const GlobalRoadmapSlide = () => {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const tracks: Track[] = useMemo(
    () => [
      {
        id: 'dt',
        name: 'zk4DT',
        lineClassName: 'bg-emerald-500/70',
        nodeClassName: 'border-emerald-600',
        iconClassName: 'border-emerald-300 text-emerald-700',
        textClassName: 'text-emerald-700',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 4v6" />
            <path d="M6 10h12" />
            <path d="M8 10v6" />
            <path d="M16 10v6" />
            <circle cx="8" cy="18" r="1.8" />
            <circle cx="16" cy="18" r="1.8" />
          </svg>
        ),
        nodes: [
          { id: 'dt-2020', year: 2020, label: 'ZKDT' },
          { id: 'dt-2024', year: 2024, label: 'DT-ZKP' },
        ],
      },
      {
        id: 'cnn',
        name: 'zk4CNN',
        lineClassName: 'bg-indigo-500/70',
        nodeClassName: 'border-indigo-600',
        iconClassName: 'border-indigo-300 text-indigo-700',
        textClassName: 'text-indigo-700',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="3" y="4" width="6" height="6" rx="1" />
            <rect x="15" y="4" width="6" height="6" rx="1" />
            <rect x="3" y="14" width="6" height="6" rx="1" />
            <rect x="15" y="14" width="6" height="6" rx="1" />
            <path d="M9 7h6M9 17h6M7 10v4M17 10v4" />
          </svg>
        ),
        nodes: [
          { id: 'cnn-2020', year: 2020, label: 'vCNN' },
          { id: 'cnn-2021-a', year: 2021, label: 'zkCNN', offset: -18, labelOffsetY: -10 },
          { id: 'cnn-2021-b', year: 2021, label: 'Mystique', offset: 18, labelOffsetY: 10 },
        ],
      },
      {
        id: 'large',
        name: 'zk4Large-NN',
        lineClassName: 'bg-amber-500/70',
        nodeClassName: 'border-amber-600',
        iconClassName: 'border-amber-300 text-amber-700',
        textClassName: 'text-amber-700',
        icon: (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="6" cy="6" r="2" />
            <circle cx="18" cy="6" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="6" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
            <path d="M8 6h4M12 8v2M10.5 12h3M8 18h8M6 8v6M18 8v6" />
          </svg>
        ),
        nodes: [
          { id: 'large-2021', year: 2021, label: 'ZEN' },
          { id: 'large-2022', year: 2022, label: 'ScalingUp' },
          { id: 'large-2024', year: 2024, label: 'ZENO' },
        ],
      },
    ],
    []
  );

  return (
    <SlideLayout title="ZKML Before LLM Era" subtitle="LLM 时代前的 ZKML 演进" footerDate="2026年1月">
      <div className="flex h-full flex-col justify-center gap-10">
        {tracks.map((track) => {
          const isActive = track.nodes.some((node) => node.id === activeNodeId);
          return (
            <div key={track.id} className="flex items-center gap-5">
              <div className="flex w-36 items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${track.iconClassName}`}
                >
                  {track.icon}
                </div>
                <span className={`text-sm font-medium ${track.textClassName}`}>{track.name}</span>
              </div>

              <div className="relative flex-1 h-10">
                <div
                  className={`absolute left-0 right-0 top-1/2 ${track.lineClassName}`}
                  style={{
                    height: isActive ? '1px' : '0.5px',
                    transform: 'translateY(-50%)',
                  }}
                />

                {track.nodes.map((node) => {
                  const isNodeActive = node.id === activeNodeId;
                  const left = `${yearToPercent(node.year)}%`;
                  const offset = node.offset ?? 0;
                  return (
                    <div
                      key={node.id}
                      className="absolute top-1/2 -translate-y-1/2"
                      style={{ left: `calc(${left} + ${offset}px)` }}
                      onMouseEnter={() => setActiveNodeId(node.id)}
                      onMouseLeave={() => setActiveNodeId(null)}
                    >
                      <div
                        className={`h-3 w-3 rounded-full border bg-white ${
                          isNodeActive ? track.nodeClassName : 'border-slate-400'
                        }`}
                      />
                      <div
                        className="absolute left-1/2 -translate-x-1/2 -top-8 whitespace-nowrap text-xs text-slate-600"
                        style={{ transform: `translate(-50%, ${node.labelOffsetY ?? 0}px)` }}
                      >
                        {node.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="mt-6">
          <div className="relative h-8">
            <div className="absolute left-0 right-0 top-1/2 bg-slate-300" style={{ height: '0.5px' }} />
            {[2021, 2022, 2023].map((year) => (
              <div
                key={year}
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: `${yearToPercent(year)}%` }}
              >
                <div className="h-3 w-[1px] bg-slate-400" />
                <div className="mt-1 -translate-x-1/2 text-[10px] text-slate-500">{year}</div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>2020</span>
            <span>2024</span>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

export default GlobalRoadmapSlide;
