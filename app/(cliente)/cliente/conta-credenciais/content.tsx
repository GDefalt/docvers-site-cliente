'use client';

import AbasConta from '@/components/AbasConta';
import EmDesenvolvimento from '@/components/EmDesenvolvimento';

export default function Content() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <h1 className="mb-6 font-headline-md text-headline-md text-on-surface">Conta</h1>
      <AbasConta />
      <EmDesenvolvimento titulo="Credenciais">A consulta e a geração de novas credenciais ainda não estão disponíveis no servidor.</EmDesenvolvimento>
    </main>
  );
}
