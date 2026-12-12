'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const filterTabs = document.querySelectorAll('.filter-tab');
    const ticketCards = document.querySelectorAll('.ticket-card');
    const searchInput = document.getElementById('search-input');
    const resultsCount = document.getElementById('results-count');
    const emptyState = document.getElementById('empty-state');

    let activeFilter = 'todos';
    let searchQuery = '';

    function updateTickets() {
      let visibleCount = 0;
      ticketCards.forEach((card) => {
        const status = card.dataset.status;
        const searchable = card.dataset.search.toLowerCase();
        const matchesFilter = activeFilter === 'todos' || status === activeFilter;
        const matchesSearch = searchable.includes(searchQuery.trim().toLowerCase());

        if (matchesFilter && matchesSearch) {
          card.classList.remove('hidden');
          visibleCount++;
        } else {
          card.classList.add('hidden');
        }
      });

      resultsCount.textContent = visibleCount === 1 ? '1 chamado encontrado' : \`\${visibleCount} chamados encontrados\`;
      emptyState.classList.toggle('hidden', visibleCount > 0);
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const isSelected = t === tab;
          t.setAttribute('aria-selected', isSelected);
          t.classList.toggle('bg-primary-container', isSelected);
          t.classList.toggle('text-on-primary', isSelected);
          t.classList.toggle('bg-surface-container-low', !isSelected);
          t.classList.toggle('text-on-surface-variant', !isSelected);
        });
        updateTickets();
      });
    });

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateTickets();
    });

    // Drawer logic
    const menuBtn = document.getElementById('menu-btn');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const navDrawer = document.getElementById('nav-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');

    function toggleDrawer(open) {
      navDrawer.classList.toggle('-translate-x-full', !open);
      drawerBackdrop.classList.toggle('hidden', !open);
    }

    menuBtn.addEventListener('click', () => toggleDrawer(true));
    closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
    drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

    // New Ticket Modal logic
    const newTicketBtn = document.getElementById('new-ticket-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const newTicketModal = document.getElementById('new-ticket-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const newTicketForm = document.getElementById('new-ticket-form');

    function toggleModal(open) {
      newTicketModal.classList.toggle('translate-y-full', !open);
      modalBackdrop.classList.toggle('hidden', !open);
    }

    newTicketBtn.addEventListener('click', () => toggleModal(true));
    closeModalBtn.addEventListener('click', () => toggleModal(false));
    modalBackdrop.addEventListener('click', () => toggleModal(false));

    newTicketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      toggleModal(false);
      newTicketForm.reset();
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface-container-low text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; } .dv-page { min-height: max(884px, 100dvh); }`}</style>
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-background flex flex-col relative shadow-sm">
        <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-sm px-4 h-14 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <button aria-label="Abrir menu" className="w-10 h-10 -ml-2 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container-low active:scale-95 transition-all" id="menu-btn" type="button">
              <span className="material-symbols-outlined text-[22px]">
                menu
              </span>
            </button>
            <h1 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
              Chamados
            </h1>
          </div>
          <button className="h-9 px-3.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-1 shadow-sm hover:bg-primary active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/estados/chamados--novo" id="new-ticket-btn" type="button">
            <span className="material-symbols-outlined text-[18px]">
              add
            </span>
            {' '}
            <span>
              Novo
            </span>
          </button>
        </header>
        <div className="bg-surface-container-lowest px-4 pt-3 pb-3 space-y-3 shadow-[0_1px_2px_rgba(19,27,46,0.04)]">
          <div className="relative">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            {' '}
            <input className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:border-primary-container focus:ring-2 focus:ring-primary-fixed focus:outline-none transition-all" id="search-input" placeholder="Buscar por número ou assunto..." type="search" />
          </div>
          <div aria-label="Filtrar chamados por status" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5" id="filter-tabs" role="tablist">
            <button aria-selected="true" className="filter-tab shrink-0 h-8 px-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md transition-all active:scale-95" data-filter="todos" role="tab" type="button">
              Todos
            </button>
            {' '}
            <button aria-selected="false" className="filter-tab shrink-0 h-8 px-3.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-all active:scale-95" data-filter="aberto" role="tab" type="button">
              Abertos
            </button>
            {' '}
            <button aria-selected="false" className="filter-tab shrink-0 h-8 px-3.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-all active:scale-95" data-filter="aguardando" role="tab" type="button">
              Aguardando você
            </button>
            {' '}
            <button aria-selected="false" className="filter-tab shrink-0 h-8 px-3.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-all active:scale-95" data-filter="resolvido" role="tab" type="button">
              Resolvidos
            </button>
          </div>
        </div>
        <main className="flex-1 px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label-md text-label-md text-on-surface-variant" id="results-count">
              6 chamados encontrados
            </span>
            {' '}
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Matriz • São Paulo
            </span>
          </div>
          <div className="flex flex-col gap-3" id="ticket-list">
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1042 divergência na assinatura digital do histórico escolar" data-status="aguardando" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span aria-label="Não lido" className="w-2 h-2 rounded-full bg-primary-container shrink-0"></span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1042
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                  {' '}
                  Aguardando você
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Divergência na assinatura digital do histórico escolar — Polo Campinas
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Secretaria Acadêmica
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  Hoje, 14:32
                </span>
              </div>
            </Link>
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1039 erro ao sincronizar lote de diplomas mec" data-status="aberto" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span aria-label="Não lido" className="w-2 h-2 rounded-full bg-primary-container shrink-0"></span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1039
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                  {' '}
                  Aberto
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Erro ao sincronizar lote de diplomas MEC (XML v4.0)
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Integração &amp; API
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  Hoje, 10:15
                </span>
              </div>
            </Link>
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1034 liberação de permissão para novo coordenador polo sorocaba" data-status="aberto" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1034
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                  {' '}
                  Aberto
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Liberação de permissão para novo coordenador no Polo Sorocaba
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Acessos &amp; Perfis
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  Ontem, 17:48
                </span>
              </div>
            </Link>
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1028 validação de modelo de contrato de matrícula 2025" data-status="aguardando" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1028
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                  {' '}
                  Aguardando você
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Validação de modelo de contrato de matrícula 2025
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Compliance
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  12/05/2025
                </span>
              </div>
            </Link>
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1019 importação em massa de prontuários antigos" data-status="resolvido" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1019
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {' '}
                  Resolvido
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Importação em massa de prontuários antigos (2018–2022)
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Migração
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  09/05/2025
                </span>
              </div>
            </Link>
            <Link href="/estados/chamados--mobile-conversa" className="ticket-card block bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-[0_1px_3px_rgba(19,27,46,0.06)] hover:bg-surface-container-low active:scale-[0.99] transition-all" data-search="#ch-1011 atualização de certificado a1 da matriz" data-status="resolvido" >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                    #CH-1011
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {' '}
                  Resolvido
                </span>
              </div>
              <h2 className="font-title-md text-title-md text-on-surface line-clamp-2 mb-2">
                Atualização de certificado digital A1 da Matriz
              </h2>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body-sm text-body-sm">
                  Certificação Digital
                </span>
                {' '}
                <span className="font-body-sm text-body-sm">
                  04/05/2025
                </span>
              </div>
            </Link>
          </div>
          <div className="hidden py-12 px-4 text-center" id="empty-state">
            <div className="w-12 h-12 rounded-full bg-surface-container mx-auto mb-3 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[24px]">
                search_off
              </span>
            </div>
            <p className="font-title-md text-title-md text-on-surface mb-1">
              Nenhum chamado encontrado
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Tente buscar por outro número ou limpar os filtros aplicados.
            </p>
          </div>
        </main>
        <div aria-hidden="true" className="fixed inset-0 bg-inverse-surface/40 z-40 hidden transition-opacity" id="drawer-backdrop"></div>
        <aside aria-label="Menu principal" className="fixed top-0 left-0 bottom-0 w-72 bg-surface-container-lowest z-50 -translate-x-full transition-transform duration-200 flex flex-col shadow-xl" id="nav-drawer">
          <div className="h-14 px-4 flex items-center justify-between border-b border-outline-variant">
            <span className="font-title-lg text-title-lg text-on-surface font-bold tracking-tight">
              DocVers
            </span>
            {' '}
            <button aria-label="Fechar menu" className="w-10 h-10 -mr-2 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" id="close-drawer-btn" type="button">
              <span className="material-symbols-outlined text-[22px]">
                close
              </span>
            </button>
          </div>
          <div className="p-4 border-b border-outline-variant bg-surface-container-low">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">
              Unidade Atual
            </p>
            <p className="font-title-md text-title-md text-on-surface">
              Matriz — São Paulo
            </p>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            <a className="flex items-center gap-3 px-3 h-11 rounded-lg text-on-surface-variant hover:bg-surface-container-low font-label-lg text-label-lg" data-soon="1" href="#">
              <span className="material-symbols-outlined text-[20px]">
                folder_open
              </span>
              {' '}
              <span>
                Documentos
              </span>
            </a>
            {' '}
            <Link href="/cliente/chamados" className="flex items-center gap-3 px-3 h-11 rounded-lg bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg" >
              <span className="material-symbols-outlined text-[20px]">
                support_agent
              </span>
              {' '}
              <span>
                Chamados
              </span>
            </Link>
            {' '}
            <Link href="/cliente/conta" className="flex items-center gap-3 px-3 h-11 rounded-lg text-on-surface-variant hover:bg-surface-container-low font-label-lg text-label-lg" >
              <span className="material-symbols-outlined text-[20px]">
                settings
              </span>
              {' '}
              <span>
                Configurações
              </span>
            </Link>
          </nav>
          <div className="p-3 border-t border-outline-variant">
            <Link href="/entrar" className="flex items-center gap-3 px-3 h-11 rounded-lg text-error hover:bg-error-container/40 font-label-lg text-label-lg" >
              <span className="material-symbols-outlined text-[20px]">
                logout
              </span>
              {' '}
              <span>
                Sair
              </span>
            </Link>
          </div>
        </aside>
        <div aria-hidden="true" className="fixed inset-0 bg-inverse-surface/40 z-40 hidden" id="modal-backdrop"></div>
        <div aria-labelledby="modal-title" aria-modal="true" className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-surface-container-lowest rounded-t-2xl z-50 translate-y-full transition-transform duration-200 p-5 shadow-2xl" id="new-ticket-modal" role="dialog">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
              Novo Chamado
            </h2>
            <button aria-label="Fechar" className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" id="close-modal-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <form className="space-y-4" id="new-ticket-form">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="ticket-subject">
                Assunto
              </label>
              {' '}
              <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-fixed focus:outline-none" id="ticket-subject" placeholder="Descreva resumidamente o problema..." required type="text" />
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="ticket-category">
                Categoria
              </label>
              {' '}
              <select className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-fixed focus:outline-none" id="ticket-category">
                <option>
                  Secretaria Acadêmica
                </option>
                <option>
                  Integração &amp; API
                </option>
                <option>
                  Acessos &amp; Perfis
                </option>
                <option>
                  Certificação Digital
                </option>
              </select>
            </div>
            <button className="w-full h-11 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary active:scale-[0.99] transition-all" type="submit">
              Abrir Chamado
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
