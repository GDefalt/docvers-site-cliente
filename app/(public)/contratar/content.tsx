'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import Etapas from '@/components/Etapas';
import type { Ciclo } from '@/lib/api';
import { contratacaoStore } from '@/lib/contratacaoStore';
import { armazenamento, brl, polos, porMes } from '@/lib/format';
import { usePlanos } from '@/lib/usePlanos';

export default function Content() {
  const router = useRouter();
  const { planos, erro } = usePlanos();
  const [codigo, setCodigo] = useState('');
  const [ciclo, setCiclo] = useState<Ciclo>(contratacaoStore.ciclo ?? 'MENSAL');

  useEffect(() => {
    if (!planos?.length) return;
    const pedido = new URLSearchParams(window.location.search).get('plano') ?? contratacaoStore.plano?.codigo ?? 'PROFISSIONAL';
    setCodigo((planos.find((p) => p.codigo === pedido) ?? planos[0]).codigo);
  }, [planos]);

  const plano = planos?.find((p) => p.codigo === codigo);
  const anual = ciclo === 'ANUAL';

  function continuar() {
    if (!plano) return;
    contratacaoStore.plano = plano;
    contratacaoStore.ciclo = ciclo;
    router.push('/contratar-instituicao');
  }

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
      <Etapas atual={1} />
      <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface mb-2">
        Escolha o plano ideal para sua instituição
      </h1>
      <p className="mb-6 text-body-lg font-body-lg text-on-surface-variant">Centralize documentos oficiais entre Matriz e Polos com versionamento auditável.</p>

      {erro && <Aviso tom="erro">{erro}</Aviso>}
      {!erro && !planos && <p className="text-on-surface-variant">Carregando planos…</p>}
      {planos && !planos.length && <Aviso>Nenhum plano disponível no momento.</Aviso>}

      {plano && (
        <>
          <div className="inline-flex p-1 mb-6 rounded-xl bg-surface-container-low border border-outline-variant">
            {(['MENSAL', 'ANUAL'] as const).map((c) => (
              <button key={c} type="button" aria-pressed={ciclo === c} onClick={() => setCiclo(c)}
                className={`px-4 py-2 rounded-lg font-label-lg text-label-lg ${ciclo === c ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant'}`}>
                {c === 'MENSAL' ? 'Mensal' : 'Anual'}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" role="radiogroup" aria-label="Plano">
            {planos!.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={p.codigo === codigo} onClick={() => setCodigo(p.codigo)}
                className={`text-left rounded-xl bg-surface-container-lowest p-6 transition-all border-2 ${p.codigo === codigo ? 'border-primary-container shadow-md' : 'border-outline-variant hover:border-primary-container'}`}>
                <span className="block text-title-lg font-title-lg text-on-surface">{p.nome}</span>
                <span className="block mt-1 text-body-sm font-body-sm text-on-surface-variant">{p.descricao}</span>
                <span className="block mt-4 text-headline-md font-headline-md text-on-surface">{brl(porMes(p, anual))}<span className="text-body-sm font-body-sm text-on-surface-variant"> /mês</span></span>
                <span className="block mt-4 text-body-sm font-body-sm text-on-surface-variant">
                  {polos(p.polosIncluidos)}<br />{armazenamento(p.armazenamentoGb)} de armazenamento<br />{p.chamadasApiMes.toLocaleString('pt-BR')} chamadas de API/mês
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-outline-variant bg-surface-container-lowest p-6">
            <div>
              <p className="font-title-lg text-title-lg text-on-surface">{plano.nome}: {brl(anual ? plano.precoAnual : plano.precoMensal)} {anual ? 'por ano' : 'por mês'}</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Polo adicional: {brl(plano.precoPoloAdicional)} por mês (não incluído nesta contratação).</p>
            </div>
            <button type="button" onClick={continuar} className="px-5 py-3 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary">
              Continuar para Instituição
            </button>
          </div>
        </>
      )}
    </main>
  );
}
