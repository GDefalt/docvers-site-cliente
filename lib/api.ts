/** Cliente HTTP da API do site. Todas as chamadas passam por /api (ver next.config.mjs). */

export type Plano = {
  id: number;
  codigo: string;
  nome: string;
  descricao: string | null;
  precoMensal: number;
  precoAnual: number;
  precoPoloAdicional: number;
  polosIncluidos: number;
  armazenamentoGb: number;
  chamadasApiMes: number;
};

export type Ciclo = 'MENSAL' | 'ANUAL';

export type Me = {
  usuario: { id: number; nome: string; email: string };
  instituicao: { id: number; tipo: 'MATRIZ' | 'POLO'; nomeFantasia: string; razaoSocial: string; cnpj: string };
  contrato: { status: string; dataFim: string | null; vigente: boolean } | null;
};

export type Contratacao = {
  plano: string;
  ciclo: Ciclo;
  instituicao: { cnpj: string; razaoSocial: string; nomeFantasia: string; emailInstitucional: string; telefone: string };
  endereco: { cep: string; logradouro: string; numero: string; complemento: string; bairro: string; cidade: string; uf: string };
  usuario: { nome: string; email: string; telefone: string; senha: string };
};

export type ContratacaoResposta = {
  idInstituicao: number;
  idUsuario: number;
  codigoContrato: string;
  plano: string;
  dataFim: string;
  clientId: string;
  clientSecret: string;
};

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Desembrulha o envelope { success, itens, errors } do back-end. */
async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T[]> {
  const indisponivel = 'Não foi possível falar com o servidor. Tente novamente em instantes.';
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      // no FormData o navegador define o Content-Type (com o boundary)
      headers: body === undefined || body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, indisponivel);
  }
  if (res.status === 204) return [];

  const texto = await res.text();
  if (res.ok && !texto) return []; // endpoints sem retorno (ex.: atribuir tag)
  let json;
  try {
    json = JSON.parse(texto);
  } catch {
    json = null;
  }
  if (!res.ok || !json?.success) {
    throw new ApiError(res.status, json?.errors?.message ?? json?.message ?? indisponivel);
  }
  return json.itens as T[];
}

export const listarPlanos = () => request<Plano>('/planos');
export const login = async (email: string, senha: string) => (await request<Me>('/auth/login', 'POST', { email, senha }))[0];
export const logout = () => request<never>('/auth/logout', 'POST');
export const obterMe = async () => (await request<Me>('/auth/me'))[0];
export const contratar = async (dados: Contratacao) => (await request<ContratacaoResposta>('/contratacao', 'POST', dados))[0];

/** Campos do DocInfoDTO do back-end. */
export type DocInfo = {
  id: number;
  idInstituicao: number;
  idMatriz: number;
  nome: string;
  versaoMax: number;
  criadoEm: string | null;
  atualizadoEm: string | null;
  publicoInstituicao: boolean;
  tags: string[] | null;
};

// repassado pelo back-end à API de Documentação, já filtrado pela instituição da sessão
export const listarDocumentos = () => request<DocInfo>('/docInfo/all');

export type Tag = { id: number; idInstituicao: number; tag: string };

export type TipoDocumento = 'REGISTRO_INTERNO' | 'PDF' | 'WORD' | 'EXCEL';

export type Documentacao = {
  id: string;
  versao: number;
  tipo: TipoDocumento | 'TXT';
  texto: string | null;
  dataCriacao: string | null;
};

export const obterDocumento = async (id: number) => (await request<DocInfo>(`/docInfo/${id}`))[0];
export const listarVersoes = (id: number) => request<Documentacao>(`/documentacao/list/${id}`);
export const linkArquivo = (uuid: string) => `/api/documentacao/doc/${uuid}`;

function formulario(dados: object, arquivo?: File) {
  const form = new FormData();
  form.append('dados', new Blob([JSON.stringify(dados)], { type: 'application/json' }));
  if (arquivo) form.append('arquivo', arquivo);
  return form;
}

export const criarVersao = (idDocInfo: number, tipo: TipoDocumento, texto: string, arquivo?: File) =>
  request<Documentacao>('/documentacao/create', 'POST', formulario({ idDocInfo, tipo, texto }, arquivo));
export const excluirVersao = (idDoc: number, uuid: string) => request<never>(`/documentacao/${idDoc}`, 'DELETE', [uuid]);
export const excluirDocumento = (id: number) => request<never>(`/docInfo/${id}`, 'DELETE');

export async function criarDocumento(nome: string, tipo: TipoDocumento, texto: string, arquivo?: File) {
  const form = formulario({ tipo, texto }, arquivo);
  const [criado] = await request<{ docInfoDTO: DocInfo }>(`/documentacao/create/full?nomeDocumento=${encodeURIComponent(nome)}`, 'POST', form);
  return criado.docInfoDTO;
}

export const listarTags = () => request<Tag>('/tags');
export const criarTag = (tag: string) => request<Tag>('/tags', 'POST', { tag });
export const editarTag = (id: number, tag: string) => request<Tag>(`/tags/${id}/${encodeURIComponent(tag)}`, 'PUT');
export const excluirTag = (id: number) => request<never>(`/tags/${id}`, 'DELETE');
export const atribuirTag = (idTag: number, idDoc: number) => request<never>(`/tags/attribute/${idTag}/docInfo/${idDoc}`, 'POST');
export const removerTag = (idTag: number, idDoc: number) => request<never>(`/tags/remove/${idTag}/docInfo/${idDoc}`, 'DELETE');

/** Mensagem exibível: regras de negócio (4xx) vêm do servidor; falhas internas não são mostradas. */
export function mensagemDeErro(e: unknown) {
  console.error(e);
  return e instanceof ApiError && e.status >= 400 && e.status < 500
    ? e.message
    : 'Não foi possível concluir a operação. Tente novamente mais tarde.';
}
