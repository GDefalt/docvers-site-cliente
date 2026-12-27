'use client';

import PlanosGrid from '@/components/PlanosGrid';
import type { Plano } from '@/lib/api';
import { armazenamento, polos } from '@/lib/format';
import { usePlanos } from '@/lib/usePlanos';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function toggleFaq(button) {
      const content = button.nextElementSibling;
      const icon = button.querySelector('.material-symbols-outlined');
      const isHidden = content.classList.contains('hidden');

      if (isHidden) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
      } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  const { planos: lista } = usePlanos();
  const valor = (codigo: string, f: (p: Plano) => string) => {
    const p = lista?.find((x) => x.codigo === codigo);
    return p ? f(p) : '—';
  };
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; }`}</style>
      <main>
        <section className="pt-14 pb-12 px-6 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            {' '}
            <span>
              Planos e Preços
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface max-w-3xl mx-auto mb-4">
            Planos flexíveis para cada tamanho de rede de ensino
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-9">
            Escolha a cobrança mensal ou anual e escale sua gestão documental conforme sua instituição cresce.
          </p>
        </section>
        <section className="pb-20 px-6 max-w-7xl mx-auto" id="planos">
          <PlanosGrid />
        </section>
        <section className="py-16 px-6 max-w-7xl mx-auto" id="comparativo">
          <div className="text-center mb-10">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
              Comparativo completo de recursos
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Analise detalhadamente o que cada plano oferece para sua secretaria e equipe de TI.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface w-2/5">
                      Recursos
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface text-center w-1/5">
                      Essencial
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-primary text-center w-1/5">
                      Profissional
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface text-center w-1/5">
                      Rede
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Armazenamento e Documentos
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Espaço em disco
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('ESSENCIAL', (p) => armazenamento(p.armazenamentoGb))}
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('PROFISSIONAL', (p) => armazenamento(p.armazenamentoGb))}
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('REDE', (p) => armazenamento(p.armazenamentoGb))}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Versionamento automático
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Tags personalizadas
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Estrutura Matriz e Polos
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Quantidade de Polos
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('ESSENCIAL', (p) => polos(p.polosIncluidos))}
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('PROFISSIONAL', (p) => polos(p.polosIncluidos))}
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      {valor('REDE', (p) => polos(p.polosIncluidos))}
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Compartilhamento entre unidades
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Controle de permissões
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Básico
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      Granular por Polo
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Avançado + Perfis
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Integrações e Segurança
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      API REST
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Webhooks
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Logs de auditoria
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      30 dias
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      1 ano
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Ilimitado
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Suporte
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Central de chamados
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Tempo de resposta SLA
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Horário comercial
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      Até 4h
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      24/7 + Gerente
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="py-16 px-6 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
              Dúvidas sobre cobrança e contratação
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Respostas rápidas sobre faturamento institucional e flexibilidade de planos.
            </p>
          </div>
          <div className="space-y-3" id="faq-accordion">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Como funciona o desconto do plano anual?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Ao optar pela cobrança anual, sua instituição garante 20% de desconto sobre o valor mensal em qualquer plano. O pagamento é realizado em uma única fatura anual com emissão imediata de Nota Fiscal.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Posso fazer upgrade ou adicionar mais Polos depois?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Sim. Você pode migrar do plano Essencial para o Profissional ou Rede a qualquer momento pelo painel administrativo da Matriz. O valor é ajustado proporcionalmente ao período restante da sua assinatura.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Quais são as formas de pagamento aceitas para instituições (CNPJ)?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Aceitamos boleto bancário corporativo, PIX e cartão de crédito empresarial. Para contratos anuais do plano Rede, também oferecemos faturamento via empenho ou transferência programada mediante análise cadastral.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  O que acontece se o contrato expirar ou houver atraso?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Seus documentos permanecem seguros. Após o vencimento, há um período de carência de 15 dias para regularização sem interrupção de leitura. Caso não seja renovado, a conta entra em modo somente leitura por 60 dias para exportação dos arquivos.
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
