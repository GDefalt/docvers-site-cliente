'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function openNewTicketModal() {
      const modal = document.getElementById('new-ticket-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeNewTicketModal() {
      const modal = document.getElementById('new-ticket-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-lg bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-8 sm:p-10 text-center">
          <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-surface-container-low border border-outline-variant/70 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>
              confirmation_number
            </span>
          </div>
          <h2 className="text-headline-sm font-headline-sm text-on-surface mb-3">
            Você ainda não abriu nenhum chamado
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant mb-8 leading-relaxed">
            Precisa de ajuda com a plataforma, integração ou polos? Abra um chamado para falar com nossa equipe de suporte.
          </p>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg font-label-lg shadow-sm transition-all active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-fixed" onClick={(e) => { w().openNewTicketModal(); }} type="button">
            <span>
              + Novo chamado
            </span>
          </button>
        </div>
      </main>
      <div className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-on-background/40 backdrop-blur-xs" id="new-ticket-modal">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-xl border border-outline-variant shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-title-lg font-title-lg text-on-surface">
              Abrir novo chamado
            </h3>
            <button className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low" onClick={(e) => { w().closeNewTicketModal(); }} type="button">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); w().closeNewTicketModal(); }}>
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                Assunto
              </label>
              {' '}
              <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed" placeholder="Ex: Dúvida sobre sincronização de polo" required type="text" />
            </div>
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                Categoria
              </label>
              {' '}
              <select className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed">
                <option>
                  Plataforma e Documentos
                </option>
                <option>
                  Integração
                </option>
                <option>
                  Matriz e Polos
                </option>
                <option>
                  Financeiro e Planos
                </option>
              </select>
            </div>
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                Descrição
              </label>
              {' '}
              <textarea className="w-full p-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed" placeholder="Descreva sua solicitação com detalhes..." required rows={3} />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg font-label-lg hover:bg-surface-container-low transition-colors" onClick={(e) => { w().closeNewTicketModal(); }} type="button">
                Cancelar
              </button>
              {' '}
              <button className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg font-label-lg shadow-sm transition-colors" type="submit">
                Enviar chamado
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
