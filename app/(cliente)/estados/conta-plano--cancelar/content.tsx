'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const modal = document.getElementById('cancel-modal');
    const pageShell = document.getElementById('page-shell');

    function closeCancelModal() {
      modal.classList.add('hidden');
      pageShell.classList.remove('blur-sm', 'pointer-events-none', 'select-none');
      pageShell.removeAttribute('aria-hidden');
    }

    function openCancelModal() {
      modal.classList.remove('hidden');
      pageShell.classList.add('blur-sm', 'pointer-events-none', 'select-none');
      pageShell.setAttribute('aria-hidden', 'true');
    }

    function confirmCancellation() {
      const btn = event.currentTarget;
      btn.textContent = 'Cancelamento agendado';
      btn.disabled = true;
      btn.classList.add('opacity-75', 'cursor-not-allowed');
      setTimeout(() => {
        closeCancelModal();
      }, 900);
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant mb-2">
            <span>
              Instituição
            </span>
            {' '}
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            {' '}
            <span className="text-on-surface font-medium">
              Conta
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface">
            Conta
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Gerencie os dados da instituição, assinatura, faturas e permissões de acesso.
          </p>
        </div>
        <div className="border-b border-outline-variant mb-8">
          <nav aria-label="Abas da conta" className="flex gap-6 overflow-x-auto">
            <Link href="/cliente/conta" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap" >
              Perfil da Instituição
            </Link>
            {' '}
            <Link href="/cliente/conta-plano" className="pb-3 border-b-2 border-primary text-label-lg font-label-lg text-primary font-semibold whitespace-nowrap" >
              Plano e faturas
            </Link>
            {' '}
            <Link href="/cliente/polos" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap" >
              Matriz e Polos
            </Link>
            {' '}
            <Link href="/cliente/conta-seguranca" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap" >
              Segurança
            </Link>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <h2 className="font-title-lg text-title-lg text-on-surface">
                    Plano Institucional Multi-Polo
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Ativo
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Matriz + até 15 Polos conectados com versionamento ilimitado.
                </p>
              </div>
              <div className="text-right">
                <div className="font-headline-sm text-headline-sm text-on-surface">
                  R$ 490,00
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    /mês
                  </span>
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  Renovação em 27/03/2025
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 mb-6">
              <div>
                <div className="font-label-md text-label-md text-on-surface-variant">
                  Armazenamento
                </div>
                <div className="font-title-md text-title-md text-on-surface mt-0.5">
                  184 GB / 500 GB
                </div>
              </div>
              <div>
                <div className="font-label-md text-label-md text-on-surface-variant">
                  Polos Ativos
                </div>
                <div className="font-title-md text-title-md text-on-surface mt-0.5">
                  8 de 15 Polos
                </div>
              </div>
              <div>
                <div className="font-label-md text-label-md text-on-surface-variant">
                  Usuários
                </div>
                <div className="font-title-md text-title-md text-on-surface mt-0.5">
                  42 Secretários
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/60">
              <button className="font-label-lg text-label-lg text-error hover:underline" onClick={(e) => { w().openCancelModal(); }} type="button">
                Cancelar assinatura
              </button>
              <div className="flex items-center gap-3">
                <button className="bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg px-4 py-2 rounded-lg cursor-pointer" data-href="/planos" type="button">
                  Alterar plano
                </button>
              </div>
            </div>
          </section>
          <section className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="font-title-lg text-title-lg text-on-surface mb-4">
                Forma de pagamento
              </h2>
              <div className="flex items-center justify-between p-4 rounded-lg border border-outline-variant bg-surface-container-low/50 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      credit_card
                    </span>
                  </span>
                  <div>
                    <div className="font-title-md text-title-md text-on-surface">
                      Mastercard •••• 4829
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Expira em 09/2028
                    </div>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm px-2 py-1 rounded bg-primary-fixed text-primary">
                  Principal
                </span>
              </div>
            </div>
            <button className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg px-4 py-2 rounded-lg" data-soon="1" type="button">
              Atualizar cartão
            </button>
          </section>
          <section className="lg:col-span-12 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
              <h2 className="font-title-lg text-title-lg text-on-surface">
                Histórico de faturas
              </h2>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Últimos 12 meses
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low/50">
                    <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant">
                      Fatura
                    </th>
                    <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant">
                      Data
                    </th>
                    <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant">
                      Valor
                    </th>
                    <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant">
                      Status
                    </th>
                    <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant text-right">
                      Recibo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                      FAT-2025-002
                    </td>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                      27/02/2025
                    </td>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                      R$ 490,00
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                        Pago
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="inline-flex items-center gap-1 text-primary font-label-md text-label-md" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                        {' '}
                        PDF
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                      FAT-2025-001
                    </td>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                      27/01/2025
                    </td>
                    <td className="px-6 py-4 font-body-md text-body-md text-on-surface">
                      R$ 490,00
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                        Pago
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="inline-flex items-center gap-1 text-primary font-label-md text-label-md" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                        {' '}
                        PDF
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <footer className="bg-surface-container-low dark:bg-inverse-surface docked full-width border-t border-outline-variant dark:border-outline">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-title-md font-title-md text-on-surface dark:text-inverse-on-surface">
              DocVers
            </span>
            {' '}
            <span className="text-body-sm font-body-sm text-on-surface-variant">
              © 2025 DocVers. Todos os direitos reservados.
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-6">
            <Link href="/servicos" className="text-label-md font-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-150" >
              Serviços
            </Link>
            {' '}
            <Link href="/planos" className="text-label-md font-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-150" >
              Planos
            </Link>
            {' '}
            <Link href="/contato" className="text-label-md font-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-150" >
              Contato
            </Link>
            {' '}
            <Link href="/legal#termos" className="text-label-md font-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-150" >
              Termos de Uso
            </Link>
            {' '}
            <Link href="/legal#privacidade" className="text-label-md font-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-150" >
              Política de Privacidade
            </Link>
          </nav>
        </div>
      </footer>
      <div aria-labelledby="modal-title" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4" id="cancel-modal" role="dialog">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-2xl max-w-lg w-full p-6">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-11 h-11 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">
                warning
              </span>
            </div>
            <div className="flex-1 pt-1">
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Cancelar assinatura?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Esta ação encerrará a renovação automática do seu plano institucional.
              </p>
            </div>
          </div>
          <div className="bg-error-container/60 border border-error/30 rounded-lg p-4 mb-5 flex items-start gap-3">
            <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
              error
            </span>
            <p className="font-body-md text-body-md text-on-error-container">
              Atenção: Após o término do período já pago (27/03/2025), sua conta entrará em modo inativo e todos os dados e documentos serão excluídos permanentemente após 1 mês.
            </p>
          </div>
          <div className="mb-6">
            <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="cancel-reason">
              Motivo do cancelamento
              {' '}
              <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">
                (opcional)
              </span>
            </label>
            {' '}
            <select className="w-full h-10 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none" id="cancel-reason" name="cancel-reason">
              <option value="">
                Selecione um motivo...
              </option>
              <option value="custo">
                Custo elevado para a instituição
              </option>
              <option value="recursos">
                Falta de recursos necessários
              </option>
              <option value="migracao">
                Mudança de sistema ou plataforma
              </option>
              <option value="encerramento">
                Encerramento ou pausa das atividades
              </option>
              <option value="outro">
                Outro motivo
              </option>
            </select>
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <button className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low rounded-lg px-4 py-2.5 font-label-lg text-label-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed" onClick={(e) => { w().closeCancelModal(); }} type="button">
              Manter meu plano
            </button>
            {' '}
            <button className="bg-error text-on-error hover:bg-error/90 rounded-lg px-4 py-2.5 font-label-lg text-label-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-error-container" onClick={(e) => { w().confirmCancellation(); }} type="button">
              Confirmar cancelamento
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
