import type { Contratacao, ContratacaoResposta, Plano } from './api';

/**
 * Dados do fluxo de contratação, só em memória: a senha e o client_secret
 * nunca vão para localStorage/sessionStorage. Recarregar a página recomeça o fluxo.
 */
export const contratacaoStore: {
  plano?: Plano;
  ciclo?: Contratacao['ciclo'];
  dados?: Omit<Contratacao, 'plano' | 'ciclo'>;
  resposta?: ContratacaoResposta;
} = {};
