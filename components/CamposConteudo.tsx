'use client';

import { useState } from 'react';
import type { TipoDocumento } from '@/lib/api';
import { CAMPO } from '@/lib/estilos';

// extensões aceitas pela API de Documentação para cada tipo
const TIPOS: Record<TipoDocumento, { nome: string; extensoes: string }> = {
  REGISTRO_INTERNO: { nome: 'Registro interno (texto)', extensoes: '' },
  PDF: { nome: 'PDF', extensoes: '.pdf' },
  WORD: { nome: 'Word', extensoes: '.doc,.docx' },
  EXCEL: { nome: 'Excel', extensoes: '.xls,.xlsx' },
};

/** Lê os campos do formulário; devolve `erro` se o arquivo não servir. */
export function lerConteudo(f: FormData) {
  const tipo = String(f.get('tipo')) as TipoDocumento;
  const texto = String(f.get('texto') ?? '');
  const arquivo = tipo === 'REGISTRO_INTERNO' ? undefined : (f.get('arquivo') as File);
  let erro = '';
  if (arquivo && !TIPOS[tipo].extensoes.split(',').some((x) => arquivo.name.toLowerCase().endsWith(x)))
    erro = `O arquivo precisa ser ${TIPOS[tipo].extensoes.replaceAll(',', ' ou ')}.`;
  else if (arquivo && arquivo.size > 20 * 1024 * 1024) erro = 'O arquivo deve ter no máximo 20 MB.';
  return { tipo, texto, arquivo, erro };
}

export default function CamposConteudo() {
  const [tipo, setTipo] = useState<TipoDocumento>('REGISTRO_INTERNO');
  const interno = tipo === 'REGISTRO_INTERNO';
  return (
    <>
      <label className="block">Tipo
        <select name="tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoDocumento)} className={CAMPO}>
          {Object.entries(TIPOS).map(([v, t]) => <option key={v} value={v}>{t.nome}</option>)}
        </select>
      </label>
      {!interno && (
        <label className="block">Arquivo (até 20 MB)
          <input key={tipo} name="arquivo" type="file" required accept={TIPOS[tipo].extensoes} className={CAMPO} />
        </label>
      )}
      <label className="block">{interno ? 'Conteúdo' : 'Descrição (opcional)'}
        <textarea name="texto" required={interno} rows={interno ? 12 : 4} className={CAMPO} />
      </label>
    </>
  );
}
