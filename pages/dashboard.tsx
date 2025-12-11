import { useEffect, useState } from 'react';
import { MermaidCard } from '../components/MermaidCard';

export default function Dashboard() {
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    const url = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001') + '/risks/summary';
    fetch(url)
      .then((r) => r.json())
      .then(setSummary)
      .catch((err) => console.error('Erro ao buscar resumo', err));
  }, []);

  return (
    <main style={{ padding: 24, fontFamily: 'Segoe UI, sans-serif' }}>
      <h2>Riscos</h2>
      <p>Total: {summary?.total ?? '-'}</p>
      <p>Críticos: {summary?.criticos ?? '-'}</p>
      <section>
        <h3>Fluxo</h3>
        <MermaidCard
          code={`flowchart TD\n  M[Reunião termina] --> T[Transcrição disponível]\n  T --> S[Fetch transcript]\n  S --> N[Normalizar]\n  N --> C[Chunk + Embeddings]\n  C --> P[LLM: riscos]\n  P --> G[Salvar e notificar]\n`}
        />
      </section>
    </main>
  );
}
