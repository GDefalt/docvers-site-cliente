'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import { listarDocumentos, type DocInfo } from '@/lib/api';
import { useSessao } from '@/lib/sessao';

const dia = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('pt-BR') : '—');

export default function Content() {
  const [docs, setDocs] = useState<DocInfo[] | null>(null);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const matriz = useSessao()?.instituicao.tipo === 'MATRIZ';

  useEffect(() => {
    listarDocumentos().then(setDocs, (e: Error) => {
      console.error(e); // o detalhe técnico não é exibido ao cliente
      setErro('Não foi possível carregar os documentos. Tente novamente mais tarde.');
    });
  }, []);

  const termo = busca.trim().toLowerCase();
  const visiveis = docs?.filter((d) => [d.nome, ...(d.tags ?? [])].some((t) => t?.toLowerCase().includes(termo)));

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-headline-md text-headline-md text-on-surface">Documentos</h1>
        <div className="flex gap-3">
          {matriz && (
            <Link href="/cliente/documentos/tags" className="px-4 py-2.5 rounded-lg border border-outline-variant font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low">
              Criar tags
            </Link>
          )}
          <Link href="/cliente/documentos/novo" className="px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg">
            Criar documentação
          </Link>
        </div>
      </div>
      {erro && <Aviso tom="erro">{erro}</Aviso>}
      {!erro && !docs && <p className="text-on-surface-variant">Carregando…</p>}
      {docs && !docs.length && <p className="text-on-surface-variant">Nenhum documento cadastrado.</p>}
      {!!docs?.length && (
        <>
          <input type="search" aria-label="Buscar por nome ou tag" placeholder="Buscar por nome ou tag" value={busca} onChange={(e) => setBusca(e.target.value)}
            className="w-full max-w-sm h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant" />
          <div className="overflow-x-auto rounded-xl border border-outline-variant bg-surface-container-lowest">
            <table className="w-full text-left font-body-md text-body-md">
              <thead className="bg-surface-container-low">
                <tr>{['Nome', 'Versão', 'Tags', 'Visibilidade', 'Criado em', 'Atualizado em'].map((h) => <th key={h} className="px-4 py-3 font-label-lg text-label-lg">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visiveis!.map((d) => (
                  <tr key={d.id}>
                    <td className="px-4 py-3"><Link href={`/cliente/documentos/${d.id}`} className="font-medium text-primary hover:underline">{d.nome}</Link></td>
                    <td className="px-4 py-3">{d.versaoMax}</td>
                    <td className="px-4 py-3">{d.tags?.join(', ') || '—'}</td>
                    <td className="px-4 py-3">{d.publicoInstituicao ? 'Toda a instituição' : 'Restrito'}</td>
                    <td className="px-4 py-3">{dia(d.criadoEm)}</td>
                    <td className="px-4 py-3">{dia(d.atualizadoEm)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!visiveis!.length && <p className="text-on-surface-variant">Nenhum documento encontrado.</p>}
        </>
      )}
    </main>
  );
}
