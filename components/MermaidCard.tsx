import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({ startOnLoad: false, theme: 'neutral' });

export function MermaidCard({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let canceled = false;
    (async () => {
      const { svg } = await mermaid.render('mermaid-' + Math.random().toString(16).slice(2), code);
      if (!canceled && ref.current) ref.current.innerHTML = svg;
    })();
    return () => {
      canceled = true;
    };
  }, [code]);

  return <div ref={ref} />;
}
