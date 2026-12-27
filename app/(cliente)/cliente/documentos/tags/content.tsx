'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import { criarTag, editarTag, excluirTag, listarTags, mensagemDeErro, type Tag } from '@/lib/api';
import { BOTAO, CAMPO, CARTAO } from '@/lib/estilos';
import { useSessao } from '@/lib/sessao';

// a API grava as tags em maiúsculas e troca espaços por "_"
const normalizar = (t: string) => t.trim().toUpperCase().replaceAll(' ', '_');

export default function Content() {
  const [tags, setTags] = useState<Tag[]>();
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [editando, setEditando] = useState<{ id: number; tag: string }>();

  useEffect(() => {
    listarTags().then(setTags, (e) => setErro(mensagemDeErro(e)));
  }, []);

  const sessao = useSessao()?.instituicao;

  // o nome vai na URL ao editar, e o back-end recusa estes caracteres no caminho
  function validar(tag: string, id?: number) {
    if (/[/\\;%?#]|\.\./.test(tag)) return 'O nome da tag não pode ter / \\ ; % ? # nem "..".';
    if (tags?.some((t) => t.tag === tag && t.id !== id)) return `A tag ${tag} já existe.`;
    return '';
  }

  async function alterar(acao: () => Promise<unknown>) {
    setErro('');
    setEnviando(true);
    try {
      await acao();
      setTags(await listarTags());
      setEditando(undefined);
    } catch (e) {
      setErro(mensagemDeErro(e));
    }
    setEnviando(false);
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const tag = normalizar(nome);
    if (!tag) return;
    const problema = validar(tag);
    if (problema) return setErro(problema);
    alterar(async () => {
      await criarTag(tag);
      setNome('');
    });
  }

  function salvarEdicao(e: React.FormEvent) {
    e.preventDefault();
    if (!editando) return;
    const tag = normalizar(editando.tag);
    if (!tag) return;
    const problema = validar(tag, editando.id);
    if (problema) return setErro(problema);
    alterar(() => editarTag(editando.id, tag));
  }

  function excluir(t: Tag) {
    if (window.confirm(`Excluir a tag ${t.tag}? Ela sairá de todos os documentos que a usam.`)) alterar(() => excluirTag(t.id));
  }

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-5">
      <Link href="/cliente/documentos" className="text-primary">← Documentos</Link>
      <h1 className="font-headline-md text-headline-md text-on-surface">Tags</h1>
      <form onSubmit={salvar} className={`${CARTAO} flex flex-col sm:flex-row gap-3`}>
        <input aria-label="Nome da nova tag" placeholder="Nome da nova tag" value={nome} onChange={(e) => setNome(e.target.value)} className={CAMPO} />
        <button type="submit" disabled={enviando || !tags || !nome.trim()} className={`${BOTAO} shrink-0`}>Criar tag</button>
      </form>
      {erro && <Aviso tom="erro">{erro}</Aviso>}
      {tags && (
        <section className={CARTAO}>
          {tags.length ? (
            <ul className="divide-y divide-outline-variant">
              {tags.map((t) => (
                <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  {editando?.id === t.id ? (
                    <form onSubmit={salvarEdicao} className="flex flex-1 flex-col sm:flex-row gap-3">
                      <input aria-label={`Novo nome da tag ${t.tag}`} autoFocus value={editando.tag} onChange={(e) => setEditando({ id: t.id, tag: e.target.value })} className={CAMPO} />
                      <button type="submit" disabled={enviando || !editando.tag.trim()} className={`${BOTAO} shrink-0`}>Salvar</button>
                      <button type="button" disabled={enviando} onClick={() => setEditando(undefined)} className="text-on-surface-variant font-medium">Cancelar</button>
                    </form>
                  ) : (
                    <>
                      <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary break-all">{t.tag}</span>
                      {/* só a Matriz altera, e apenas as próprias tags */}
                      {sessao?.tipo === 'MATRIZ' && t.idInstituicao === sessao.id && (
                        <div className="flex gap-4">
                          <button type="button" aria-label={`Editar tag ${t.tag}`} disabled={enviando} onClick={() => { setErro(''); setEditando({ id: t.id, tag: t.tag }); }} className="text-primary font-medium disabled:opacity-60">Editar</button>
                          <button type="button" aria-label={`Excluir tag ${t.tag}`} disabled={enviando} onClick={() => excluir(t)} className="text-error font-medium disabled:opacity-60">Excluir</button>
                        </div>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-on-surface-variant">Nenhuma tag criada.</p>
          )}
        </section>
      )}
    </main>
  );
}
