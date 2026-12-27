import type { Plano } from './api';

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const data = (iso: string | null) => (iso ? iso.split('-').reverse().join('/') : '—');
export const cnpj = (v: string) => v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
export const armazenamento = (gb: number) => (gb >= 1000 ? `${(gb / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} TB` : `${gb} GB`);
export const polos = (n: number) => (n > 0 ? `1 Matriz + até ${n} ${n === 1 ? 'Polo' : 'Polos'}` : '1 Matriz, sem Polos incluídos');

/** Valor mensal exibido: no anual é o preço anual dividido por 12. */
export const porMes = (p: Plano, anual: boolean) => (anual ? p.precoAnual / 12 : p.precoMensal);

/** Maior desconto do anual entre os planos, em %. */
export const descontoAnual = (planos: Plano[]) =>
  Math.max(0, ...planos.map((p) => (p.precoMensal > 0 ? Math.round((1 - p.precoAnual / (p.precoMensal * 12)) * 100) : 0)));
