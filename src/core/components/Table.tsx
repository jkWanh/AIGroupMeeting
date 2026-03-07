import React, { useState } from 'react';
import { cls } from '../theme';

export type TableColumn = {
  key: string;
  header: React.ReactNode;
  headerClassName?: string;
};

export type TableRow = Record<string, React.ReactNode>;

export type SlideTableProps = {
  columns: TableColumn[];
  rows: TableRow[];
  /** When true the table pops up full-size on hover */
  zoomOnHover?: boolean;
  className?: string;
};

/**
 * A grid-based comparison table that optionally zooms on hover.
 */
const SlideTable = ({
  columns,
  rows,
  zoomOnHover = true,
  className = '',
}: SlideTableProps) => {
  const [hovered, setHovered] = useState(false);

  const gridCols = `grid-cols-${columns.length}`;

  const tableContent = (
    <div className={`grid ${gridCols} text-sm`} style={{ gridTemplateColumns: columns.map(() => '1fr').join(' ') }}>
      {columns.map((col) => (
        <div
          key={col.key}
          className={`px-4 py-3 font-semibold ${col.headerClassName ?? 'bg-slate-100 text-slate-700'}`}
        >
          {col.header}
        </div>
      ))}
      {rows.map((row, rIdx) =>
        columns.map((col) => (
          <div
            key={`${rIdx}-${col.key}`}
            className="border-t border-slate-200 px-4 py-3 text-slate-700"
          >
            {row[col.key]}
          </div>
        ))
      )}
    </div>
  );

  return (
    <>
      <div
        className={`overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm ${className}`}
        onMouseEnter={() => zoomOnHover && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {tableContent}
      </div>

      {hovered && (
        <div className={cls.overlay}>
          <div className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
            {tableContent}
          </div>
        </div>
      )}
    </>
  );
};

export default SlideTable;
