'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import CamposConteudo, { lerConteudo } from '@/components/CamposConteudo';
import {
  ApiError, atribuirTag, criarVersao, excluirDocumento, excluirVersao, linkArquivo, listarTags, listarVersoes,
  mensagemDeErro, obterDocumento, removerTag,
  type DocInfo, type Documentacao, type Tag,
} from '@/lib/api';
import { BOTAO, CAMPO, CARTAO } from '@/lib/estilos';
import { useSessao } from '@/lib/sessao';

const PERIGO = 'text-error font-medium disabled:opacity-60';

export default function Content() {
  const id = Number(useParams().id);
  const [doc, setDoc] = useState<DocInfo>();
  const [tags, setTags] = useState<Tag[]>([]);
  const [versoes, setVersoes] = useState<Documentacao[]>([]);
  const [escolhidas, setEscolhidas] = useState<number[]>([]);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [novaVersao, setNovaVersao] = useState(false);
  const router = useRouter();
  const idInstituicao = useSessao()?.instituicao.id;

  // a API responde 404 quando o documento não tem versões
  const buscarVersoes = () =>
    listarVersoes(id).then(
      (lista) => lista.sort((a, b) => b.versao - a.versao || (b.dataCriacao ?? '').localeCompare(a.dataCriacao ?? '')),
      (e) => {
        if (e instanceof ApiError && e.status === 404) return [];
        throw e;
      },
    );

  useEffect(() => {
    const falha = (e: unknown) => setErro(mensagemDeErro(e));
    obterDocumento(id).then(setDoc, falha);
    listarTags().then(setTags, falha);
    buscarVersoes().then(setVersoes, falha);
  }, [id]);

  async function alterar(acao: () => Promise<unknown>) {
    setErro('');
    setEnviando(true);
    try {
      await acao();
      setDoc(await obterDocumento(id));
      setVersoes(await buscarVersoes());
      setEscolhidas([]);
      setNovaVersao(false);
    } catch (e) {
      setErro(mensagemDeErro(e));
      // parte da ação pode ter sido gravada (ex.: várias tags): mostra o estado real
      await obterDocumento(id).then(setDoc, () => {});
    }
    setEnviando(false);
  }

  // a API atribui uma tag por chamada
  const atribuirEscolhidas = () =>
    alterar(async () => {
      for (const idTag of escolhidas) await atribuirTag(idTag, id);
    });

  const marcar = (idTag: number) =>
    setEscolhidas((atual) => (atual.includes(idTag) ? atual.filter((x) => x !== idTag) : [...atual, idTag]));

  function salvarVersao(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const conteudo = lerConteudo(new FormData(e.currentTarget));
    if (conteudo.erro) return setErro(conteudo.erro);
    alterar(() => criarVersao(id, conteudo.tipo, conteudo.texto, conteudo.arquivo));
  }

  async function excluirTudo() {
    if (!window.confirm(`Excluir a documentação "${doc?.nome}" e todas as versões? Essa ação não pode ser desfeita.`)) return;
    setErro('');
    setEnviando(true);
    try {
      await excluirDocumento(id);
      router.push('/cliente/documentos');
    } catch (e) {
      setErro(mensagemDeErro(e));
      setEnviando(false);
    }
  }

  // só a instituição dona pode criar versões e excluir
  const dono = doc?.idInstituicao === idInstituicao;
  const atribuidas = doc?.tags ?? [];
  const disponiveis = tags.filter((t) => !atribuidas.includes(t.tag));

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-5">
      <Link href="/cliente/documentos" className="text-primary">← Documentos</Link>
      {erro && <Aviso tom="erro">{erro}</Aviso>}
      {!doc ? (
        !erro && <p className="text-on-surface-variant">Carregando…</p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-headline-md text-headline-md text-on-surface break-words min-w-0">{doc.nome}</h1>
            {dono && (
              <div className="flex gap-3">
                <button type="button" disabled={enviando} onClick={() => setNovaVersao(!novaVersao)} className={BOTAO}>
                  {novaVersao ? 'Cancelar' : 'Nova versão'}
                </button>
                <button type="button" disabled={enviando} onClick={excluirTudo} className={`${PERIGO} px-4 py-2.5 rounded-lg border border-error/40`}>
                  Excluir documentação
                </button>
              </div>
            )}
          </div>

          {novaVersao && (
            <form onSubmit={salvarVersao} className={`${CARTAO} space-y-4`}>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Nova versão</h2>
              <CamposConteudo />
              <button type="submit" disabled={enviando} className={BOTAO}>{enviando ? 'Salvando…' : 'Salvar versão'}</button>
            </form>
          )}

          <section className={`${CARTAO} space-y-4`}>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Tags</h2>
            {atribuidas.length ? (
              <ul className="flex flex-wrap gap-2">
                {atribuidas.map((nome) => {
                  const tag = tags.find((t) => t.tag === nome);
                  return (
                    <li key={nome} className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-primary">
                      {nome}
                      {tag && (
                        <button type="button" aria-label={`Remover tag ${nome}`} disabled={enviando} onClick={() => alterar(() => removerTag(tag.id, id))}>×</button>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-on-surface-variant">Nenhuma tag atribuída.</p>
            )}
            {disponiveis.length ? (
              <fieldset disabled={enviando} className="space-y-3 border-t border-outline-variant pt-4">
                <legend className="sr-only">Tags para atribuir</legend>
                <p className="text-on-surface-variant">Marque uma ou mais tags para atribuir:</p>
                <div className="flex flex-wrap gap-2">
                  {disponiveis.map((t) => (
                    <label key={t.id} className="flex items-center gap-2 px-3 py-1 rounded-full border border-outline-variant cursor-pointer">
                      <input type="checkbox" checked={escolhidas.includes(t.id)} onChange={() => marcar(t.id)} />
                      {t.tag}
                    </label>
                  ))}
                </div>
                <button type="button" disabled={!escolhidas.length} onClick={atribuirEscolhidas} className={BOTAO}>
                  {escolhidas.length > 1 ? `Atribuir ${escolhidas.length} tags` : 'Atribuir tag'}
                </button>
              </fieldset>
            ) : (
              <p className="text-on-surface-variant">
                {tags.length ? 'Todas as tags já foram atribuídas.' : 'Nenhuma tag criada.'}
              </p>
            )}
          </section>

          <section className={`${CARTAO} space-y-4`}>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Conteúdo</h2>
            {!versoes.length && <p className="text-on-surface-variant">Nenhum conteúdo cadastrado.</p>}
            {versoes.map((v) => (
              <article key={v.id} className="border-t border-outline-variant pt-3">
                <p className="text-on-surface-variant">
                  Versão {v.versao}{v.dataCriacao && ` · ${new Date(v.dataCriacao).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}`}
                </p>
                {v.texto && <p className="mt-2 whitespace-pre-wrap break-words">{v.texto}</p>}
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  {v.tipo !== 'REGISTRO_INTERNO' && (
                    <a href={linkArquivo(v.id)} className="text-primary font-medium">Baixar arquivo</a>
                  )}
                  {/* a API falha ao excluir a última versão; para isso existe "Excluir documentação" */}
                  {dono && versoes.length > 1 && (
                    <button type="button" disabled={enviando} className={PERIGO}
                      onClick={() => window.confirm('Excluir esta versão? Essa ação não pode ser desfeita.') && alterar(() => excluirVersao(id, v.id))}>
                      Excluir versão
                    </button>
                  )}
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
