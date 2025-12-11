import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Audita Teams MVP</h1>
      <p>Tab pessoal e bot para riscos em transcrições.</p>
      <Link href="/dashboard">Ir para Dashboard</Link>
    </main>
  );
}
