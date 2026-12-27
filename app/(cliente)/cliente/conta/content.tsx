'use client';

import AbasConta from '@/components/AbasConta';
import { cnpj } from '@/lib/format';
import { useSessao } from '@/lib/sessao';

function Campo({ id, rotulo, valor }: { id: string; rotulo: string; valor: string }) {
  return (
    <div>
      <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor={id}>{rotulo}</label>
      <input id={id} readOnly value={valor} className="w-full h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md" />
    </div>
  );
}

const CARTAO = 'bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6';

export default function Content() {
  const me = useSessao();
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="mb-6">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">Conta</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">Dados da instituição e do seu acesso. A edição ainda não está disponível.</p>
      </div>
      <AbasConta />
      {!me ? (
        <p className="text-on-surface-variant">Carregando…</p>
      ) : (
        <div className="flex flex-col gap-6">
          <section className={CARTAO}>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-4">Dados da Instituição</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Campo id="nome-fantasia" rotulo="Nome Fantasia" valor={me.instituicao.nomeFantasia} />
              <Campo id="razao-social" rotulo="Razão Social" valor={me.instituicao.razaoSocial} />
              <Campo id="cnpj" rotulo="CNPJ" valor={cnpj(me.instituicao.cnpj)} />
              <Campo id="tipo-unidade" rotulo="Tipo de Unidade" valor={me.instituicao.tipo === 'MATRIZ' ? 'Matriz' : 'Polo'} />
            </div>
          </section>
          <section className={CARTAO}>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-4">Seu acesso</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Campo id="resp-nome" rotulo="Nome completo" valor={me.usuario.nome} />
              <Campo id="resp-email" rotulo="E-mail" valor={me.usuario.email} />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
