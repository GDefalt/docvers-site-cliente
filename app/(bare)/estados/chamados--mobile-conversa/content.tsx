'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    const infoToggle = document.getElementById('info-toggle');
    const infoDetails = document.getElementById('info-details');
    const infoChevron = document.getElementById('info-chevron');

    infoToggle.addEventListener('click', () => {
      const isExpanded = infoToggle.getAttribute('aria-expanded') === 'true';
      infoToggle.setAttribute('aria-expanded', String(!isExpanded));
      infoDetails.classList.toggle('hidden');
      infoChevron.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
    });

    const resolveBtn = document.getElementById('resolve-btn');
    const statusBadge = document.getElementById('status-badge');

    resolveBtn.addEventListener('click', () => {
      statusBadge.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm whitespace-nowrap';
      statusBadge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>Resolvido';
      resolveBtn.innerHTML = '<span class="material-symbols-outlined text-[16px] text-secondary">task_alt</span><span>Resolvido</span>';
    });

    const composerForm = document.getElementById('composer-form');
    const messageInput = document.getElementById('message-input');
    const chatThread = document.getElementById('chat-thread');
    const typingIndicator = document.getElementById('typing-indicator');

    composerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = messageInput.value.trim();
      if (!text) return;

      const msgWrapper = document.createElement('div');
      msgWrapper.className = 'flex flex-col items-end ml-auto max-w-[88%] space-y-1';
      msgWrapper.innerHTML = \`
        <div class="flex items-center gap-2">
          <span class="font-label-sm text-label-sm text-on-surface-variant">Agora</span>
          <span class="font-label-md text-label-md text-primary">Você</span>
        </div>
        <div class="bg-primary-fixed text-on-primary-fixed rounded-xl rounded-tr-sm p-3">
          <p class="font-body-md text-body-md"></p>
        </div>
      \`;
      msgWrapper.querySelector('p').textContent = text;
      chatThread.insertBefore(msgWrapper, typingIndicator);
      messageInput.value = '';
      chatThread.scrollTop = chatThread.scrollHeight;
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface-container-low text-on-background antialiased">
      <style>{`.dv-page { font-family: 'Inter', sans-serif; } .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; vertical-align: middle; } @keyframes typingBounce { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-3px); opacity: 1; } } .typing-dot:nth-child(1) { animation: typingBounce 1.2s infinite 0s; } .typing-dot:nth-child(2) { animation: typingBounce 1.2s infinite 0.2s; } .typing-dot:nth-child(3) { animation: typingBounce 1.2s infinite 0.4s; } .dv-page { min-height: max(884px, 100dvh); }`}</style>
      <div className="max-w-[390px] mx-auto min-h-screen flex flex-col bg-background shadow-sm relative">
        <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-md shadow-sm px-4 pt-3 pb-3">
          <div className="flex items-center justify-between gap-2">
            <Link href="/estados/chamados--mobile-lista" className="inline-flex items-center gap-1 text-primary font-label-lg text-label-lg hover:opacity-80 transition-opacity active:scale-95" >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              {' '}
              <span>
                Voltar
              </span>
            </Link>
            {' '}
            <button className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors active:scale-95" id="resolve-btn" type="button">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                check_circle
              </span>
              {' '}
              <span>
                Marcar como resolvido
              </span>
            </button>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="font-title-lg text-title-lg text-on-surface tracking-tight">
                #CH-1042
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm whitespace-nowrap" id="status-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                {' '}
                Aguardando você
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
              Polo Campinas
            </span>
          </div>
        </header>
        <section className="bg-surface-container-low border-b border-outline-variant/50 px-4 py-2.5">
          <button aria-expanded="false" className="w-full flex items-center justify-between text-left" id="info-toggle" type="button">
            <div className="flex items-center flex-wrap gap-x-3 gap-y-1">
              <div className="flex items-center gap-1">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Prioridade:
                </span>
                {' '}
                <span className="font-label-sm text-label-sm text-error">
                  Alta
                </span>
              </div>
              <span className="text-outline-variant">
                •
              </span>
              <div className="flex items-center gap-1">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Resp.:
                </span>
                {' '}
                <span className="font-label-sm text-label-sm text-on-surface">
                  Lucas Ferreira
                </span>
              </div>
              <span className="text-outline-variant">
                •
              </span>
              <div className="flex items-center gap-1">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  24/03/2025
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant transition-transform duration-200" id="info-chevron">
              expand_more
            </span>
          </button>
          <div className="hidden mt-2.5 pt-2.5 border-t border-outline-variant/40 grid grid-cols-2 gap-2" id="info-details">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Aberto em
              </p>
              <p className="font-body-sm text-body-sm text-on-surface">
                24/03/2025 às 09:05
              </p>
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Categoria
              </p>
              <p className="font-body-sm text-body-sm text-on-surface">
                Versionamento
              </p>
            </div>
            <div className="col-span-2">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Assunto
              </p>
              <p className="font-body-sm text-body-sm text-on-surface">
                Sincronização de Regimento Interno v4 entre Matriz e Polo Campinas
              </p>
            </div>
          </div>
        </section>
        <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4" id="chat-thread">
          <div className="flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              Hoje, 24 de Março
            </span>
          </div>
          <div className="flex items-start gap-2.5 max-w-[88%]">
            <div className="w-7 h-7 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">
              LF
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-label-md text-label-md text-on-surface">
                  Lucas Ferreira
                </span>
                {' '}
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  09:14
                </span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl rounded-tl-sm p-3 shadow-sm">
                <p className="font-body-md text-body-md text-on-surface">
                  Olá! Identificamos que a versão v4 do Regimento Interno foi publicada na Matriz, mas o Polo Campinas ainda está com a trava de aprovação pendente. Você poderia enviar o PDF assinado para validarmos a sincronização?
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end ml-auto max-w-[88%] space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                09:28
              </span>
              {' '}
              <span className="font-label-md text-label-md text-primary">
                Você
              </span>
            </div>
            <div className="bg-primary-fixed text-on-primary-fixed rounded-xl rounded-tr-sm p-3 space-y-2.5">
              <p className="font-body-md text-body-md">
                Bom dia, Lucas! Segue o arquivo atualizado já com a assinatura da coordenação acadêmica.
              </p>
              <a className="flex items-center gap-2.5 bg-surface-container-lowest/90 border border-outline-variant/60 rounded-lg px-2.5 py-2 hover:bg-surface-container-lowest transition-colors" href="#anexo">
                <span className="material-symbols-outlined text-[20px] text-primary">
                  description
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-label-md text-label-md text-on-surface truncate">
                    regimento-interno-v4.pdf
                  </p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    1.4 MB · PDF
                  </p>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  download
                </span>
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5 max-w-[88%]">
            <div className="w-7 h-7 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">
              LF
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-label-md text-label-md text-on-surface">
                  Lucas Ferreira
                </span>
                {' '}
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  09:41
                </span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl rounded-tl-sm p-3 shadow-sm">
                <p className="font-body-md text-body-md text-on-surface">
                  Recebido! Já liberei a sincronização automática para o Polo Campinas. Pode confirmar se o documento aparece como "Aprovado" no seu painel?
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5" id="typing-indicator">
            <div className="w-7 h-7 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm text-label-sm shrink-0">
              LF
            </div>
            <div className="inline-flex items-center gap-2 bg-surface-container-lowest border border-outline-variant/60 rounded-full px-3 py-1.5 shadow-sm">
              <div className="flex items-center gap-1">
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>
                {' '}
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>
                {' '}
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>
              </div>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                digitando...
              </span>
            </div>
          </div>
        </main>
        <footer className="sticky bottom-0 z-30 bg-surface-container-lowest border-t border-outline-variant/60 px-3 py-2.5">
          <form className="flex items-center gap-2" id="composer-form">
            <button aria-label="Anexar arquivo" className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors" type="button">
              <span className="material-symbols-outlined text-[20px]">
                attach_file
              </span>
            </button>
            {' '}
            <input className="flex-1 h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant/70 text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed" id="message-input" placeholder="Escreva sua resposta..." type="text" />
            {' '}
            <button className="h-10 px-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg inline-flex items-center gap-1.5 hover:bg-primary-container transition-colors active:scale-95" type="submit">
              <span>
                Enviar
              </span>
              {' '}
              <span className="material-symbols-outlined text-[18px]">
                send
              </span>
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}
