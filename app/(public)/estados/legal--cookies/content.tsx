'use client';

import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    (function () {
      function setupToggle(buttonId) {
        const btn = document.getElementById(buttonId);
        if (!btn) return;
        btn.addEventListener('click', function () {
          const isChecked = btn.getAttribute('aria-checked') === 'true';
          const nextState = !isChecked;
          btn.setAttribute('aria-checked', String(nextState));
          const thumb = btn.querySelector('.toggle-thumb');
          if (nextState) {
            btn.classList.remove('bg-outline-variant');
            btn.classList.add('bg-primary');
            thumb.classList.remove('translate-x-1');
            thumb.classList.add('translate-x-6');
          } else {
            btn.classList.remove('bg-primary');
            btn.classList.add('bg-outline-variant');
            thumb.classList.remove('translate-x-6');
            thumb.classList.add('translate-x-1');
          }
        });
      }

      function setToggleState(buttonId, state) {
        const btn = document.getElementById(buttonId);
        if (!btn) return;
        btn.setAttribute('aria-checked', String(state));
        const thumb = btn.querySelector('.toggle-thumb');
        if (state) {
          btn.classList.remove('bg-outline-variant');
          btn.classList.add('bg-primary');
          thumb.classList.remove('translate-x-1');
          thumb.classList.add('translate-x-6');
        } else {
          btn.classList.remove('bg-primary');
          btn.classList.add('bg-outline-variant');
          thumb.classList.remove('translate-x-6');
          thumb.classList.add('translate-x-1');
        }
      }

      function showToast(message) {
        const toast = document.getElementById('toast-feedback');
        const msgEl = document.getElementById('toast-message');
        msgEl.textContent = message;
        toast.classList.remove('hidden');
        toast.classList.add('flex');
        setTimeout(function () {
          toast.classList.add('hidden');
          toast.classList.remove('flex');
        }, 3000);
      }

      setupToggle('toggle-desempenho');
      setupToggle('toggle-marketing');

      document.getElementById('btn-recusar').addEventListener('click', function () {
        setToggleState('toggle-desempenho', false);
        setToggleState('toggle-marketing', false);
        showToast('Cookies opcionais recusados.');
      });

      document.getElementById('btn-salvar').addEventListener('click', function () {
        showToast('Suas preferências de cookies foram salvas.');
      });

      document.getElementById('btn-aceitar').addEventListener('click', function () {
        setToggleState('toggle-desempenho', true);
        setToggleState('toggle-marketing', true);
        showToast('Todos os cookies foram aceitos.');
      });

      document.getElementById('close-modal-btn').addEventListener('click', function () {
        showToast('Preferências mantidas.');
      });
    })();`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-3 border-b border-outline-variant pb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm">
              <span className="material-symbols-outlined text-sm">
                gavel
              </span>
              {' '}
              Central de Transparência
            </span>
            <h1 className="text-headline-lg font-headline-lg text-on-surface">
              DocVers — Documentação Legal
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant">
              Políticas de privacidade, termos de uso, conformidade com a LGPD e diretrizes de segurança para instituições de ensino, matrizes e polos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  Política de Privacidade e LGPD
                </h2>
                <span className="text-label-md font-label-md text-secondary bg-secondary-container/40 px-2.5 py-1 rounded-full">
                  Atualizado em 2025
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                A DocVers trata os dados institucionais e acadêmicos com rigorosos padrões de criptografia em trânsito e em repouso, garantindo auditabilidade completa entre a Matriz e os Polos credenciados.
              </p>
              <div className="pt-2 space-y-2">
                <div className="h-3 bg-surface-container rounded w-full"></div>
                <div className="h-3 bg-surface-container rounded w-5/6"></div>
                <div className="h-3 bg-surface-container rounded w-4/6"></div>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">
                  cookie
                </span>
              </div>
              <h3 className="text-title-md font-title-md text-on-surface">
                Gestão de Cookies
              </h3>
              <p className="text-body-sm font-body-sm text-on-surface-variant">
                Gerencie suas preferências de privacidade e controle quais categorias de cookies são utilizadas durante sua navegação.
              </p>
              <span className="inline-block text-label-lg font-label-lg text-primary">
                Configurar preferências →
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-headline-sm font-headline-sm text-on-surface">
              Termos de Uso da Plataforma
            </h2>
            <p className="text-body-md font-body-md text-on-surface-variant">
              Estabelece as responsabilidades de versionamento, guarda documental, controle de acesso por perfil e retenção de registros oficiais.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 space-y-2">
                <div className="h-3 bg-surface-container-high rounded w-1/2"></div>
                <div className="h-2.5 bg-surface-container-high rounded w-full"></div>
              </div>
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 space-y-2">
                <div className="h-3 bg-surface-container-high rounded w-2/3"></div>
                <div className="h-2.5 bg-surface-container-high rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto" id="cookie-modal-backdrop">
        <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-2xl bg-surface-container-lowest rounded-xl border border-outline-variant shadow-2xl overflow-hidden flex flex-col my-auto" id="cookie-modal" role="dialog">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-outline-variant/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">
                  cookie
                </span>
              </div>
              <div>
                <h2 className="text-headline-sm font-headline-sm text-on-surface" id="modal-title">
                  Preferências de cookies
                </h2>
                <p className="text-body-sm font-body-sm text-on-surface-variant">
                  Controle de privacidade DocVers
                </p>
              </div>
            </div>
            <button aria-label="Fechar modal" className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/legal" id="close-modal-btn" type="button">
              <span className="material-symbols-outlined">
                close
              </span>
            </button>
          </div>
          <div className="px-6 py-5 space-y-5 overflow-y-auto max-h-[665px]">
            <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
              Utilizamos cookies para garantir o funcionamento seguro da plataforma DocVers, lembrar suas preferências de acesso entre Matriz e Polos e aprimorar continuamente sua experiência. Você pode personalizar suas escolhas abaixo.
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 pr-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-title-md font-title-md text-on-surface">
                      Necessários
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/50 text-on-secondary-container text-label-sm font-label-sm">
                      <span className="material-symbols-outlined text-xs">
                        lock
                      </span>
                      {' '}
                      Sempre ativo
                    </span>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    Essenciais para autenticação, segurança das sessões, proteção contra fraudes e navegação básica na plataforma. Não podem ser desativados.
                  </p>
                </div>
                <div className="shrink-0 flex items-center">
                  <button aria-checked="true" aria-label="Cookies necessários sempre ativos" className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary/50 cursor-not-allowed opacity-80" disabled role="switch" type="button">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-on-primary translate-x-6 transition-transform"></span>
                  </button>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/40 transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 pr-2">
                  <h3 className="text-title-md font-title-md text-on-surface">
                    Desempenho
                  </h3>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    Ajudam a medir o uso da plataforma, identificar gargalos e melhorar a velocidade de carregamento e sincronização de documentos.
                  </p>
                </div>
                <div className="shrink-0 flex items-center">
                  <button aria-checked="true" aria-label="Alternar cookies de desempenho" className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2" id="toggle-desempenho" role="switch" type="button">
                    <span className="toggle-thumb inline-block h-4 w-4 transform rounded-full bg-on-primary translate-x-6 transition-transform duration-200"></span>
                  </button>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/40 transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 pr-2">
                  <h3 className="text-title-md font-title-md text-on-surface">
                    Marketing
                  </h3>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    Utilizados para exibir comunicações relevantes, novidades sobre recursos institucionais e campanhas alinhadas ao perfil da sua instituição.
                  </p>
                </div>
                <div className="shrink-0 flex items-center">
                  <button aria-checked="false" aria-label="Alternar cookies de marketing" className="relative inline-flex h-6 w-11 items-center rounded-full bg-outline-variant transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2" id="toggle-marketing" role="switch" type="button">
                    <span className="toggle-thumb inline-block h-4 w-4 transform rounded-full bg-on-primary translate-x-1 transition-transform duration-200"></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 bg-surface-container-low/60 border-t border-outline-variant/60 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button className="px-4 py-2.5 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed text-center cursor-pointer" data-href="/legal" id="btn-recusar" type="button">
              Recusar opcionais
            </button>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button className="px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-label-lg font-label-lg text-on-surface hover:bg-surface-container transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed text-center cursor-pointer" data-href="/legal" id="btn-salvar" type="button">
                Salvar preferências
              </button>
              {' '}
              <button className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg hover:bg-primary-container shadow-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2 text-center cursor-pointer" data-href="/legal" id="btn-aceitar" type="button">
                Aceitar todos
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-lg bg-inverse-surface text-inverse-on-surface shadow-lg text-body-sm font-body-sm" id="toast-feedback">
        <span className="material-symbols-outlined text-secondary-fixed text-lg">
          check_circle
        </span>
        {' '}
        <span id="toast-message">
          Preferências salvas com sucesso.
        </span>
      </div>
    </>
  );
}
