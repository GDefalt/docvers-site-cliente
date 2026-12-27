'use client';

import Link from 'next/link';
import Aviso from '@/components/Aviso';
import { cnpj, data } from '@/lib/format';
import { useSessao } from '@/lib/sessao';

const STATUS: Record<string, string> = {
  PENDENTE_PAGAMENTO: 'Pendente de pagamento',
  ATIVO: 'Ativo',
  VENCIDO: 'Vencido',
  CANCELADO: 'Cancelado',
  ENCERRADO: 'Encerrado',
};

const CARTAO = 'bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-5 sm:p-6 shadow-sm';

export default function Content() {
  const me = useSessao();
  if (!me) return <main className="flex-1 p-8 text-on-surface-variant">Carregando…</main>;

  const { instituicao, contrato } = me;
  const dias = contrato?.dataFim ? Math.round((Date.parse(`${contrato.dataFim}T00:00:00`) - new Date().setHours(0, 0, 0, 0)) / 86_400_000) : null;

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
      <section className={CARTAO}>
        <h1 className="font-headline-md text-headline-md text-on-surface">{instituicao.nomeFantasia}</h1>
        <p className="mt-1 text-on-surface-variant">
          {instituicao.tipo === 'MATRIZ' ? 'Matriz' : 'Polo'} · CNPJ: <span className="font-medium text-on-surface">{cnpj(instituicao.cnpj)}</span>
        </p>
      </section>

      {contrato && !contrato.vigente && <Aviso tom="erro">O contrato não está vigente. Fale com o suporte para regularizar o acesso.</Aviso>}
      {contrato?.vigente && dias !== null && dias <= 30 && (
        <Aviso>Seu contrato vence {dias === 0 ? 'hoje' : `em ${dias} ${dias === 1 ? 'dia' : 'dias'}`} ({data(contrato.dataFim)}).</Aviso>
      )}

      <section className={CARTAO}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface mb-4">Contrato</h2>
        {contrato ? (
          <dl className="grid grid-cols-2 gap-4">
            <div><dt className="text-on-surface-variant">Situação</dt><dd className="font-title-md text-title-md">{STATUS[contrato.status] ?? contrato.status}</dd></div>
            <div><dt className="text-on-surface-variant">Vencimento</dt><dd className="font-title-md text-title-md">{data(contrato.dataFim)}</dd></div>
          </dl>
        ) : (
          <p className="text-on-surface-variant">Nenhum contrato encontrado.</p>
        )}
      </section>

      <section className={CARTAO}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">Utilização, chamados e polos</h2>
        <p className="text-on-surface-variant">Esses resumos ainda não estão disponíveis no servidor.</p>
        <Link href="/cliente/conta" className="mt-3 inline-block font-label-lg text-label-lg text-primary">Ver dados da conta →</Link>
      </section>
    </main>
  );
}
