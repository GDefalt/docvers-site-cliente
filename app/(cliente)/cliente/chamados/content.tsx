'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    let currentFilter = 'todos';

    function setFilter(filter, btn) {
      currentFilter = filter;
      document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('bg-primary-fixed', 'text-on-primary-fixed-variant', 'font-semibold');
        tab.classList.add('text-on-surface-variant', 'hover:bg-surface-container-low');
        tab.setAttribute('aria-selected', 'false');
      });
      btn.classList.remove('text-on-surface-variant', 'hover:bg-surface-container-low');
      btn.classList.add('bg-primary-fixed', 'text-on-primary-fixed-variant', 'font-semibold');
      btn.setAttribute('aria-selected', 'true');
      filterTickets();
    }

    function filterTickets() {
      const query = document.getElementById('ticket-search').value.toLowerCase().trim();
      document.querySelectorAll('.ticket-item').forEach(item => {
        const status = item.getAttribute('data-status');
        const text = item.textContent.toLowerCase();
        const matchesFilter = currentFilter === 'todos' || status === currentFilter;
        const matchesQuery = !query || text.includes(query);
        item.classList.toggle('hidden', !(matchesFilter && matchesQuery));
      });
    }

    function selectTicket(ticketId, btn) {
      document.querySelectorAll('.ticket-item').forEach(item => {
        item.classList.remove('bg-primary-fixed/40', 'border-primary-container');
        item.classList.add('bg-surface-container-lowest', 'border-transparent');
      });
      btn.classList.remove('bg-surface-container-lowest', 'border-transparent');
      btn.classList.add('bg-primary-fixed/40', 'border-primary-container');

      // Remove unread dot on click
      const dot = btn.querySelector('.bg-primary-container.rounded-full');
      if (dot && dot.classList.contains('w-2')) {
        dot.remove();
      }
    }

    function sendMessage(event) {
      event.preventDefault();
      const input = document.getElementById('message-input');
      const text = input.value.trim();
      if (!text) return;

      const thread = document.getElementById('message-thread');
      const typingIndicator = thread.lastElementChild;

      const msgWrapper = document.createElement('div');
      msgWrapper.className = 'flex flex-col items-end gap-1.5 max-w-2xl ml-auto';
      msgWrapper.innerHTML = \`
        <div class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
          <span class="font-medium text-on-surface">Ana Paula Mendes</span>
          <span>•</span>
          <span>Agora</span>
        </div>
        <div class="p-4 rounded-xl rounded-tr-sm bg-primary-fixed text-on-primary-fixed border border-primary-fixed-dim/50 shadow-sm">
          <p class="font-body-md text-body-md leading-relaxed"></p>
        </div>
      \`;
      msgWrapper.querySelector('p').textContent = text;
      thread.insertBefore(msgWrapper, typingIndicator);
      input.value = '';
      thread.scrollTop = thread.scrollHeight;
    }

    function markAsResolved() {
      const badge = document.getElementById('chat-status-badge');
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm';
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Resolvido';
    }

    function openNewTicketModal() {
      document.getElementById('message-input').focus();
    }

    function showTicketTab(name) {
      document.querySelectorAll('[data-ticket-tab]').forEach((b) => {
        const on = b.getAttribute('data-ticket-tab') === name;
        'border-primary text-primary font-semibold'.split(' ').forEach((c) => b.classList.toggle(c, on));
        'border-transparent text-on-surface-variant'.split(' ').forEach((c) => b.classList.toggle(c, !on));
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('[data-ticket-pane="conversa"]').forEach((el) => el.classList.toggle('hidden', name !== 'conversa'));
      const desc = document.querySelector('[data-ticket-pane="descricao"]');
      if (desc) {
        desc.classList.toggle('hidden', name !== 'descricao');
        const subj = document.getElementById('chat-subject');
        const dst = desc.querySelector('[id$="-assunto"]');
        if (subj && dst) dst.textContent = subj.textContent;
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; } /* Custom subtle scrollbar */ .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; } .custom-scrollbar::-webkit-scrollbar-track { background: transparent; } .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #c5c5d4; border-radius: 9999px; } .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #757684; }`}</style>
      <div className="dv-toolbar flex shrink-0 items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-lowest px-4 py-3 lg:px-6">
        <h1 className="font-headline-sm text-headline-sm text-on-surface">
          Chamados
        </h1>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg font-medium hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-all active:scale-[0.98] shadow-sm" onClick={(e) => { w().openNewTicketModal(); }} type="button">
            <span className="material-symbols-outlined text-[18px]">
              add
            </span>
            {' '}
            <span>
              Novo chamado
            </span>
          </button>
        </div>
      </div>
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden bg-surface">
          <section className="w-full lg:w-[360px] xl:w-[380px] shrink-0 bg-surface-container-lowest border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col min-h-0 max-h-[430px] lg:max-h-none">
            <div className="p-4 border-b border-outline-variant/70 space-y-3 shrink-0">
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  search
                </span>
                {' '}
                <input className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="ticket-search" onInput={(e) => { w().filterTickets(); }} placeholder="Buscar por número ou assunto..." type="text" />
              </div>
              <div aria-label="Filtrar chamados por status" className="flex items-center gap-1 overflow-x-auto pb-0.5 no-scrollbar" role="tablist">
                <button aria-selected="true" className="filter-tab px-2.5 py-1.5 rounded-lg font-label-md text-label-md bg-primary-fixed text-on-primary-fixed-variant font-semibold whitespace-nowrap transition-colors" data-filter="todos" onClick={(e) => { w().setFilter('todos', e.currentTarget); }} role="tab" type="button">
                  Todos
                </button>
                {' '}
                <button aria-selected="false" className="filter-tab px-2.5 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low whitespace-nowrap transition-colors" data-filter="abertos" onClick={(e) => { w().setFilter('abertos', e.currentTarget); }} role="tab" type="button">
                  Abertos
                </button>
                {' '}
                <button aria-selected="false" className="filter-tab px-2.5 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low whitespace-nowrap transition-colors" data-filter="aguardando" onClick={(e) => { w().setFilter('aguardando', e.currentTarget); }} role="tab" type="button">
                  Aguardando você
                </button>
                {' '}
                <button aria-selected="false" className="filter-tab px-2.5 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low whitespace-nowrap transition-colors" data-filter="resolvidos" onClick={(e) => { w().setFilter('resolvidos', e.currentTarget); }} role="tab" type="button">
                  Resolvidos
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-outline-variant/60" id="ticket-list">
              <button className="ticket-item w-full text-left p-4 bg-primary-fixed/40 hover:bg-primary-fixed/50 transition-colors border-l-4 border-primary-container flex flex-col gap-2" data-status="aguardando" data-ticket-id="CH-1042" onClick={(e) => { w().selectTicket('CH-1042', e.currentTarget); }} type="button">
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" title="Não lido"></span>
                    {' '}
                    <span className="font-label-md text-label-md text-primary font-semibold">
                      #CH-1042
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Hoje, 14:32
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface font-semibold leading-snug line-clamp-2">
                  Integração de notas do Polo Norte
                </p>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    {' '}
                    Aguardando você
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Integração / API
                  </span>
                </div>
              </button>
              <button className="ticket-item w-full text-left p-4 bg-surface-container-lowest hover:bg-surface-container-low transition-colors border-l-4 border-transparent flex flex-col gap-2" data-status="abertos" data-ticket-id="CH-1039" onClick={(e) => { w().selectTicket('CH-1039', e.currentTarget); }} type="button">
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" title="Não lido"></span>
                    {' '}
                    <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
                      #CH-1039
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Ontem, 17:15
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface font-medium leading-snug line-clamp-2">
                  Permissão de acesso para nova secretária do Polo Sul
                </p>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                    {' '}
                    Em atendimento
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Acessos
                  </span>
                </div>
              </button>
              <button className="ticket-item w-full text-left p-4 bg-surface-container-lowest hover:bg-surface-container-low transition-colors border-l-4 border-transparent flex flex-col gap-2" data-status="abertos" data-ticket-id="CH-1035" onClick={(e) => { w().selectTicket('CH-1035', e.currentTarget); }} type="button">
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
                      #CH-1035
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    21/03/2025
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface font-medium leading-snug line-clamp-2">
                  Dúvida sobre retenção de históricos escolares antigos
                </p>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                    {' '}
                    Aberto
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Compliance
                  </span>
                </div>
              </button>
              <button className="ticket-item w-full text-left p-4 bg-surface-container-lowest hover:bg-surface-container-low transition-colors border-l-4 border-transparent flex flex-col gap-2" data-status="resolvidos" data-ticket-id="CH-1028" onClick={(e) => { w().selectTicket('CH-1028', e.currentTarget); }} type="button">
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2">
                    <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
                      #CH-1028
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    18/03/2025
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface font-medium leading-snug line-clamp-2">
                  Exportação em lote de contratos de matrícula 2025
                </p>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Resolvido
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Documentos
                  </span>
                </div>
              </button>
            </div>
          </section>
          <section className="flex-1 flex flex-col min-w-0 min-h-0 bg-surface">
            <div className="bg-surface-container-lowest border-b border-outline-variant px-4 lg:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label-lg text-label-lg text-primary font-semibold" id="chat-ticket-id">
                    #CH-1042
                  </span>
                  {' '}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm" id="chat-status-badge">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    {' '}
                    Aguardando você
                  </span>
                  {' '}
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm" id="chat-category-badge">
                    Integração / API
                  </span>
                </div>
                <h1 className="font-headline-sm text-headline-sm text-on-surface truncate" id="chat-subject">
                  Integração de notas do Polo Norte
                </h1>
              </div>
              <div className="shrink-0">
                <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors" onClick={(e) => { w().markAsResolved(); }} type="button">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Marcar como resolvido
                  </span>
                </button>
              </div>
            </div>
            <div className="bg-surface-container-low/80 border-b border-outline-variant/70 px-4 lg:px-6 py-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
              <div className="flex items-center gap-2 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">
                  Prioridade:
                </span>
                {' '}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                  {' '}
                  Alta
                </span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">
                  Responsável:
                </span>
                {' '}
                <span className="font-medium text-on-surface">
                  Lucas Ferreira - Suporte
                </span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">
                  Aberto em:
                </span>
                {' '}
                <span className="font-medium text-on-surface">
                  24/03/2025
                </span>
              </div>
            </div>
            <div role="tablist" aria-label="Seções do chamado" className="flex gap-6 border-b border-outline-variant bg-surface-container-lowest px-4 lg:px-6">
              <button type="button" role="tab" data-ticket-tab="conversa" onClick={(e) => { w().showTicketTab('conversa'); }} className="ticket-tab -mb-px inline-flex items-center gap-1.5 border-b-2 px-1 py-3 font-label-lg text-label-lg transition-colors hover:text-on-surface border-primary text-primary font-semibold">
                <span className="material-symbols-outlined text-[18px]">
                  chat
                </span>
                Conversa
              </button>
              <button type="button" role="tab" data-ticket-tab="descricao" onClick={(e) => { w().showTicketTab('descricao'); }} className="ticket-tab -mb-px inline-flex items-center gap-1.5 border-b-2 px-1 py-3 font-label-lg text-label-lg transition-colors hover:text-on-surface border-transparent text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">
                  description
                </span>
                Descrição
              </button>
            </div>
            <div id="ticket-description" role="tabpanel" className="hidden flex-1 space-y-4 overflow-y-auto p-4 lg:p-6" data-ticket-pane="descricao">
              <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
                <h2 className="mb-3 font-title-md text-title-md text-on-surface">
                  Descrição do chamado
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Texto informado na abertura do chamado. Descreva aqui o problema, o que era esperado e o que aconteceu, com passos para reproduzir quando possível. Este conteúdo é genérico por enquanto e será substituído pelos dados reais do chamado.
                </p>
              </section>
              <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
                <h2 className="mb-3 font-title-md text-title-md text-on-surface">
                  Detalhes
                </h2>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Assunto
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      <span id="ticket-description-assunto">
                        Integração de notas do Polo Norte
                      </span>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Categoria
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      Integração / API
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Prioridade
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      Alta
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Canal
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      Portal do cliente
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Aberto por
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      Responsável da instituição
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label-md text-label-md text-on-surface-variant">
                      Aberto em
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      24/03/2025
                    </dd>
                  </div>
                </dl>
              </section>
              <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
                <h2 className="mb-3 font-title-md text-title-md text-on-surface">
                  Anexos
                </h2>
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]">
                    attach_file
                  </span>
                  Nenhum anexo na abertura do chamado.
                </div>
              </section>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-6 space-y-5" id="message-thread" data-ticket-pane="conversa">
              <div className="flex items-center justify-center">
                <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                  24 de março de 2025
                </span>
              </div>
              <div className="flex flex-col items-end gap-1.5 max-w-2xl ml-auto">
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-medium text-on-surface">
                    Ana Paula Mendes
                  </span>
                  {' '}
                  <span>
                    •
                  </span>
                  {' '}
                  <span>
                    10:15
                  </span>
                </div>
                <div className="p-4 rounded-xl rounded-tr-sm bg-primary-fixed text-on-primary-fixed border border-primary-fixed-dim/50 shadow-sm space-y-3">
                  <p className="font-body-md text-body-md leading-relaxed">
                    Olá equipe! Estamos tentando sincronizar os boletins e atas de notas do Polo Norte via API desde hoje de manhã, mas o endpoint de envio está retornando erro 422 para alguns alunos transferidos.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant/80 text-on-surface hover:bg-surface-container-low transition-colors" href="#">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        description
                      </span>
                      {' '}
                      <span className="font-label-md text-label-md">
                        log_erro_api.json
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        (48 KB)
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start gap-1.5 max-w-2xl mr-auto">
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                  <div className="w-6 h-6 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center font-label-sm text-label-sm font-semibold">
                    LF
                  </div>
                  <span className="font-medium text-on-surface">
                    Lucas Ferreira - Suporte
                  </span>
                  {' '}
                  <span>
                    •
                  </span>
                  {' '}
                  <span>
                    11:02
                  </span>
                </div>
                <div className="p-4 rounded-xl rounded-tl-sm bg-surface-container-lowest text-on-surface border border-outline-variant shadow-sm space-y-2">
                  <p className="font-body-md text-body-md leading-relaxed">
                    Olá, Ana Paula! Obrigado por enviar o arquivo de log. Analisamos o
                    {' '}
                    <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-label-md text-label-md">
                      log_erro_api.json
                    </code>
                    {' '}
                    e identificamos que o campo
                    {' '}
                    <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-label-md text-label-md">
                      codigo_polo_origem
                    </code>
                    {' '}
                    está sendo enviado como nulo para alunos transferidos da Matriz para o Polo Norte.
                  </p>
                  <p className="font-body-md text-body-md leading-relaxed">
                    Você poderia confirmar se o sistema acadêmico local está preenchendo esse identificador antes do disparo?
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 max-w-2xl ml-auto">
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-medium text-on-surface">
                    Ana Paula Mendes
                  </span>
                  {' '}
                  <span>
                    •
                  </span>
                  {' '}
                  <span>
                    14:32
                  </span>
                </div>
                <div className="p-4 rounded-xl rounded-tr-sm bg-primary-fixed text-on-primary-fixed border border-primary-fixed-dim/50 shadow-sm">
                  <p className="font-body-md text-body-md leading-relaxed">
                    Verifiquei com a equipe de TI aqui do colégio e realmente o campo estava indo vazio nas transferências internas. Já ajustamos o mapeamento e vamos rodar um novo lote de testes agora.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm pt-1">
                <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                  {' '}
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "150ms" }}></span>
                  {' '}
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "300ms" }}></span>
                </div>
                <span>
                  Lucas Ferreira está digitando...
                </span>
              </div>
            </div>
            <form className="bg-surface-container-lowest border-t border-outline-variant p-3 lg:px-6 lg:py-4 shrink-0" onSubmit={(e) => { w().sendMessage(e); }} data-ticket-pane="conversa">
              <div className="flex items-center gap-2.5">
                <button className="p-2.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors shrink-0" title="Anexar arquivo" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    attach_file
                  </span>
                </button>
                {' '}
                <input className="flex-1 h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="message-input" placeholder="Escreva sua resposta..." type="text" />
                {' '}
                <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg font-medium hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-all active:scale-[0.98] shrink-0" type="submit">
                  <span>
                    Enviar
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </>
  );
}
