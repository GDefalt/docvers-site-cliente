'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    // Copy Client ID
    const copyClientIdBtn = document.getElementById('copy-client-id-btn');
    const copyClientIdIcon = document.getElementById('copy-client-id-icon');
    const copyClientIdText = document.getElementById('copy-client-id-text');
    const clientIdInput = document.getElementById('client-id-input');

    copyClientIdBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(clientIdInput.value);
      } catch (e) {}
      copyClientIdIcon.textContent = 'check';
      copyClientIdText.textContent = 'Copiado!';
      setTimeout(() => {
        copyClientIdIcon.textContent = 'content_copy';
        copyClientIdText.textContent = 'Copiar';
      }, 2000);
    });

    // Copy cURL code
    const copyCurlBtn = document.getElementById('copy-curl-btn');
    const copyCurlIcon = document.getElementById('copy-curl-icon');
    const copyCurlText = document.getElementById('copy-curl-text');
    const curlCodeBlock = document.getElementById('curl-code-block');

    copyCurlBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(curlCodeBlock.innerText);
      } catch (e) {}
      copyCurlIcon.textContent = 'check';
      copyCurlText.textContent = 'Copiado!';
      setTimeout(() => {
        copyCurlIcon.textContent = 'content_copy';
        copyCurlText.textContent = 'Copiar código';
      }, 2000);
    });

    // Regenerate modal
    const regenerateBtn = document.getElementById('regenerate-btn');
    const regenerateModal = document.getElementById('regenerate-modal');
    const cancelModalBtn = document.getElementById('cancel-modal-btn');
    const confirmModalBtn = document.getElementById('confirm-modal-btn');

    regenerateBtn.addEventListener('click', () => {
      regenerateModal.classList.remove('hidden');
      regenerateModal.classList.add('flex');
    });

    function closeModal() {
      regenerateModal.classList.add('hidden');
      regenerateModal.classList.remove('flex');
    }

    cancelModalBtn.addEventListener('click', closeModal);
    confirmModalBtn.addEventListener('click', closeModal);`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; vertical-align: middle; } .font-mono-code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }`}</style>
      <main className="flex-1 min-w-0 flex flex-col">
        <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
              <span>
                Portal do Cliente
              </span>
              {' '}
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
              {' '}
              <span className="text-on-surface">
                Conta
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile lg:font-headline-lg lg:text-headline-lg text-on-surface">
              Conta
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Gerencie os dados institucionais, segurança, credenciais de integração e faturamento da sua conta.
            </p>
          </div>
          <div className="border-b border-outline-variant overflow-x-auto">
            <nav aria-label="Abas da conta" className="flex gap-6 min-w-max">
              <Link href="/cliente/conta" className="py-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-colors" >
                Dados
              </Link>
              {' '}
              <Link href="/cliente/conta-seguranca" className="py-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-colors" >
                Segurança
              </Link>
              {' '}
              <Link href="/cliente/conta-credenciais" aria-current="page" className="py-3 border-b-2 border-primary text-primary font-label-lg text-label-lg font-semibold" >
                Credenciais de API
              </Link>
              {' '}
              <Link href="/cliente/conta-plano" className="py-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-colors" >
                Plano e faturas
              </Link>
            </nav>
          </div>
          <div className="rounded-xl bg-tertiary-fixed border border-tertiary-fixed-dim p-4 flex items-start gap-3" role="alert">
            <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[22px] shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
              warning
            </span>
            <p className="font-body-md text-body-md text-on-tertiary-fixed">
              <strong className="font-semibold">
                Atenção:
              </strong>
              {' '}
              O Client Secret é exibido apenas uma vez no momento da geração. Guarde-o em local seguro.
            </p>
          </div>
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-outline-variant">
              <div>
                <h2 className="font-title-lg text-title-lg text-on-surface">
                  Chaves de acesso
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Utilize estas credenciais OAuth 2.0 para autenticar integrações com a API do DocVers.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-fixed-variant font-label-sm text-label-sm self-start sm:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {' '}
                Produção ativa
              </span>
            </div>
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="client-id-input">
                  Client ID
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-mono-code text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed" id="client-id-input" readOnly type="text" defaultValue="dv_live_98a7f6e5d4c3b2a1" />
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed shrink-0" id="copy-client-id-btn" type="button">
                    <span className="material-symbols-outlined text-[18px]" id="copy-client-id-icon">
                      content_copy
                    </span>
                    {' '}
                    <span id="copy-client-id-text">
                      Copiar
                    </span>
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="client-secret-input">
                  Client Secret
                </label>
                {' '}
                <input aria-describedby="client-secret-note" className="w-full h-10 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface-variant font-mono-code text-body-md tracking-widest focus:outline-none" id="client-secret-input" readOnly type="text" defaultValue="••••••••••••••••••••••••••••••••" />
                <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 pt-0.5" id="client-secret-note">
                  <span className="material-symbols-outlined text-[16px]">
                    lock
                  </span>
                  {' '}
                  <span>
                    O segredo não pode ser visualizado novamente
                  </span>
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Ao gerar novas credenciais, o par anterior será revogado imediatamente.
              </p>
              <button className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/estados/conta-credenciais--confirmar" id="regenerate-btn" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                {' '}
                <span>
                  Gerar novas credenciais
                </span>
              </button>
            </div>
          </section>
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="font-title-lg text-title-lg text-on-surface">
                  Exemplo de uso (cURL)
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Solicite um token de acesso enviando suas credenciais para o endpoint de autenticação.
                </p>
              </div>
              <button className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-md text-label-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed self-start sm:self-auto shrink-0" id="copy-curl-btn" type="button">
                <span className="material-symbols-outlined text-[18px]" id="copy-curl-icon">
                  content_copy
                </span>
                {' '}
                <span id="copy-curl-text">
                  Copiar código
                </span>
              </button>
            </div>
            <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 sm:p-5 overflow-x-auto border border-outline/30">
              <pre className="font-mono-code text-body-sm leading-relaxed" id="curl-code-block">
                <code>
                  <span className="text-secondary-fixed-dim">
                    {"curl"}
                  </span>
                  {" -X POST https://api.docvers.com.br/v1/oauth/token \\\n  -H "}
                  <span className="text-inverse-primary">
                    {"\"Content-Type: application/json\""}
                  </span>
                  {" \\\n  -d "}
                  <span className="text-inverse-primary">
                    {"'{\n    \"grant_type\": \"client_credentials\",\n    \"client_id\": \"dv_live_98a7f6e5d4c3b2a1\",\n    \"client_secret\": \"SEU_CLIENT_SECRET\"\n  }'"}
                  </span>
                </code>
              </pre>
            </div>
          </section>
        </div>
      </main>
      <div className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-on-background/40" id="regenerate-modal">
        <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-xl max-w-md w-full p-6 space-y-4" role="dialog">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant shrink-0">
              <span className="material-symbols-outlined text-[22px]">
                warning
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="font-title-md text-title-md text-on-surface" id="modal-title">
                Gerar novas credenciais?
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                As credenciais atuais serão invalidadas imediatamente. Qualquer integração em produção que utilize o Client ID atual deixará de funcionar até ser atualizada.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button className="h-10 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-colors" id="cancel-modal-btn" type="button">
              Cancelar
            </button>
            {' '}
            <button className="h-10 px-4 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg transition-colors" id="confirm-modal-btn" type="button">
              Confirmar geração
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
