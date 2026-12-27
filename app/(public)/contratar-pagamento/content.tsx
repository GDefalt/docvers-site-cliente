'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import Etapas from '@/components/Etapas';
import { contratar } from '@/lib/api';
import { contratacaoStore } from '@/lib/contratacaoStore';
import { brl, cnpj } from '@/lib/format';

/** Revisão e envio (POST /api/contratacao). O back-end desta versão não processa pagamento. */
export default function Content() {
  const router = useRouter();
  const [pronto, setPronto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (contratacaoStore.plano && contratacaoStore.dados) setPronto(true);
    else router.replace('/contratar');
  }, [router]);

  const { plano, ciclo, dados } = contratacaoStore;
  if (!pronto || !plano || !ciclo || !dados) return <main className="flex-1" />;

  async function confirmar() {
    setErro('');
    setEnviando(true);
    try {
      contratacaoStore.resposta = await contratar({ plano: plano!.codigo, ciclo: ciclo!, ...dados! });
      contratacaoStore.dados = undefined; // descarta a senha da memória
      router.push('/contratar-confirmacao');
    } catch (e) {
      setErro((e as Error).message);
      setEnviando(false);
    }
  }

  const linhas = [
    ['Plano', plano.nome],
    ['Cobrança', ciclo === 'ANUAL' ? `Anual — ${brl(plano.precoAnual)}` : `Mensal — ${brl(plano.precoMensal)}`],
    ['Instituição', dados.instituicao.nomeFantasia],
    ['Razão social', dados.instituicao.razaoSocial],
    ['CNPJ', cnpj(dados.instituicao.cnpj.replace(/\D/g, ''))],
    ['Responsável', dados.usuario.nome],
    ['E-mail de acesso', dados.usuario.email],
  ];

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <Etapas atual={3} />
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
        <h1 className="font-headline-md text-headline-md text-on-surface">Revise e confirme</h1>
        <dl className="divide-y divide-outline-variant">
          {linhas.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3">
              <dt className="text-on-surface-variant">{k}</dt>
              <dd className="text-right text-on-surface font-medium break-all">{v}</dd>
            </div>
          ))}
        </dl>
        <Aviso>O pagamento online ainda não está disponível: nenhuma cobrança é feita ao confirmar.</Aviso>
        {erro && <Aviso tom="erro">{erro}</Aviso>}
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3">
          <Link href="/contratar-instituicao" className="text-center px-5 py-2.5 rounded-lg border border-outline-variant text-on-surface font-label-lg text-label-lg">Voltar</Link>
          <button type="button" onClick={confirmar} disabled={enviando} className="px-6 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg disabled:opacity-60">
            {enviando ? 'Enviando…' : 'Confirmar contratação'}
          </button>
        </div>
      </section>
    </main>
  );
}
