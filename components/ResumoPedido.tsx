'use client';

import { useEffect, useState } from 'react';
import { contratacaoStore } from '@/lib/contratacaoStore';
import { armazenamento, brl, polos } from '@/lib/format';

/** Plano escolhido na etapa 1. */
export default function ResumoPedido() {
  const [store, setStore] = useState<typeof contratacaoStore>({});
  useEffect(() => setStore({ ...contratacaoStore }), []);
  const { plano, ciclo } = store;
  if (!plano) return null;
  const anual = ciclo === 'ANUAL';

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm space-y-3">
      <h2 className="font-title-md text-title-md text-on-surface pb-3 border-b border-outline-variant">Resumo do pedido</h2>
      <p className="font-label-lg text-label-lg text-on-surface">Plano {plano.nome}</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">
        {polos(plano.polosIncluidos)}<br />{armazenamento(plano.armazenamentoGb)} de armazenamento<br />Cobrança {anual ? 'anual' : 'mensal'}
      </p>
      <p className="pt-3 border-t border-outline-variant font-headline-sm text-headline-sm text-primary">
        {brl(anual ? plano.precoAnual : plano.precoMensal)} <span className="font-body-sm text-body-sm text-on-surface-variant">/{anual ? 'ano' : 'mês'}</span>
      </p>
    </div>
  );
}
