import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'neutral',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 14,
  sequence: {
    actorMargin: 80,
    messageMargin: 40,
    mirrorActors: false,
    bottomMarginAdj: 10,
    useMaxWidth: true,
  },
});

export type MermaidProps = {
  chart: string;
  className?: string;
};

let counter = 0;

const Mermaid = ({ chart, className = '' }: MermaidProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState('');

  useEffect(() => {
    const id = `mermaid-${counter++}`;
    mermaid.render(id, chart).then(({ svg }) => {
      setSvg(svg);
    });
  }, [chart]);

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};

export default Mermaid;
