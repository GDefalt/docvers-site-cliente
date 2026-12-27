'use client';

import Link from 'next/link';
import { useState } from 'react';
import Aviso from '@/components/Aviso';
import { usePlanos } from '@/lib/usePlanos';
import { armazenamento, brl, descontoAnual, polos, porMes } from '@/lib/format';

/** Alternância mensal/anual + cartões dos planos ativos (GET /api/planos). */
export default function PlanosGrid() {
  const { planos, erro } = usePlanos();
  const [anual, setAnual] = useState(false);
  const botao = (on: boolean) =>
    `px-5 py-2 rounded-lg font-label-lg text-label-lg transition-all ${on ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`;

  if (erro) return <Aviso tom="erro">{erro}</Aviso>;
  if (!planos) return <p className="text-center font-body-md text-body-md text-on-surface-variant">Carregando planos…</p>;
  if (!planos.length) return <Aviso>Nenhum plano disponível no momento.</Aviso>;

  const desconto = descontoAnual(planos);
  return (
    <>
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-surface-container-low border border-outline-variant">
          <button type="button" aria-pressed={!anual} className={botao(!anual)} onClick={() => setAnual(false)}>Mensal</button>
          <button type="button" aria-pressed={anual} className={botao(anual)} onClick={() => setAnual(true)}>
            Anual{desconto > 0 && ` (-${desconto}%)`}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-left">
        {planos.map((p) => {
          const destaque = p.codigo === 'PROFISSIONAL';
          return (
            <div key={p.id} className={`relative flex flex-col justify-between rounded-xl bg-surface-container-lowest p-6 ${destaque ? 'border-2 border-primary-container shadow-md' : 'border border-outline-variant shadow-sm'}`}>
              {destaque && (
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">Mais popular</span>
              )}
              <div>
                <h3 className="font-title-lg text-title-lg text-on-surface">{p.nome}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{p.descricao}</p>
                <div className="my-6">
                  <span className="font-headline-lg text-headline-lg text-on-surface">{brl(porMes(p, anual))}</span>{' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant">/mês</span>
                  {anual && <p className="font-label-md text-label-md text-secondary mt-1">Cobrado anualmente ({brl(p.precoAnual)}/ano)</p>}
                </div>
                <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant mb-8">
                  {[
                    polos(p.polosIncluidos),
                    `${armazenamento(p.armazenamentoGb)} de armazenamento`,
                    `${p.chamadasApiMes.toLocaleString('pt-BR')} chamadas de API por mês`,
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary">check</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={`/contratar?plano=${p.codigo}`} className={`w-full text-center py-2.5 rounded-lg font-label-lg text-label-lg transition-colors ${destaque ? 'bg-primary-container text-on-primary hover:bg-primary' : 'border border-outline-variant text-on-surface hover:bg-surface-container-low'}`}>
                Contratar
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
