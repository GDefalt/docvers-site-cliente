'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Aviso from '@/components/Aviso';
import CamposConteudo, { lerConteudo } from '@/components/CamposConteudo';
import { criarDocumento, mensagemDeErro } from '@/lib/api';
import { BOTAO, CAMPO, CARTAO } from '@/lib/estilos';

export default function Content() {
  const router = useRouter();
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get('nome')).trim();
    const conteudo = lerConteudo(f);
    if (!nome) return setErro('Informe o nome do documento.');
    if (conteudo.erro) return setErro(conteudo.erro);

    setErro('');
    setEnviando(true);
    try {
      const criado = await criarDocumento(nome, conteudo.tipo, conteudo.texto, conteudo.arquivo);
      router.push(`/cliente/documentos/${criado.id}`);
    } catch (err) {
      setErro(mensagemDeErro(err));
      setEnviando(false);
    }
  }

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-5">
      <Link href="/cliente/documentos" className="text-primary">← Documentos</Link>
      <h1 className="font-headline-md text-headline-md text-on-surface">Nova documentação</h1>
      <form onSubmit={salvar} className={`${CARTAO} space-y-4`}>
        <label className="block">Nome do documento
          <input name="nome" required className={CAMPO} />
        </label>
        <CamposConteudo />
        {erro && <Aviso tom="erro">{erro}</Aviso>}
        <button type="submit" disabled={enviando} className={BOTAO}>{enviando ? 'Salvando…' : 'Criar documentação'}</button>
      </form>
    </main>
  );
}
