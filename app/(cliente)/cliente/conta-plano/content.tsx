'use client';

import AbasConta from '@/components/AbasConta';
import EmDesenvolvimento from '@/components/EmDesenvolvimento';
import { data } from '@/lib/format';
import { useSessao } from '@/lib/sessao';

export default function Content() {
  const contrato = useSessao()?.contrato;
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <h1 className="mb-6 font-headline-md text-headline-md text-on-surface">Conta</h1>
      <AbasConta />
      {contrato && (
        <section className="mb-6 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
          <h2 className="mb-2 font-headline-sm text-headline-sm text-on-surface">Seu contrato</h2>
          <p className="text-on-surface-variant">{contrato.vigente ? 'Vigente' : 'Não vigente'} · vencimento em {data(contrato.dataFim)}</p>
        </section>
      )}
      <EmDesenvolvimento titulo="Pagamentos e faturas">O método de pagamento ainda será disponibilizado.</EmDesenvolvimento>
    </main>
  );
}
