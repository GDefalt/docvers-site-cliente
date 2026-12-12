'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function copyToClipboard(elementId, buttonEl) {
      const text = document.getElementById(elementId).innerText.trim();
      navigator.clipboard.writeText(text).then(() => {
        const label = buttonEl.querySelector('.copy-label');
        const icon = buttonEl.querySelector('.material-symbols-outlined');
        const originalLabel = label.innerText;
        const originalIcon = icon.innerText;

        label.innerText = 'Copiado!';
        icon.innerText = 'check';
        buttonEl.classList.add('border-secondary', 'text-secondary');

        setTimeout(() => {
          label.innerText = originalLabel;
          icon.innerText = originalIcon;
          buttonEl.classList.remove('border-secondary', 'text-secondary');
        }, 2000);
      });
    }

    document.getElementById('concluir-btn').addEventListener('click', () => {
      const backdrop = document.getElementById('modal-backdrop');
      const bgApp = document.getElementById('background-app');
      backdrop.classList.add('opacity-0', 'pointer-events-none', 'transition-opacity', 'duration-200');
      bgApp.classList.remove('blur-sm', 'opacity-80', 'pointer-events-none');
    });

    document.getElementById('close-modal-icon').addEventListener('click', () => {
      document.getElementById('concluir-btn').click();
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant mb-1">
              <span>
                Matriz São Paulo
              </span>
              {' '}
              <span className="material-symbols-outlined text-sm" data-icon="chevron_right">
                chevron_right
              </span>
              {' '}
              <span>
                Configurações
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-surface">
              Conta
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md font-label-md">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              {' '}
              Plano Institucional
            </span>
          </div>
        </div>
        <div className="border-b border-outline-variant mb-8">
          <nav className="flex gap-6 overflow-x-auto">
            <Link href="/cliente/conta" className="pb-3 text-label-lg font-label-lg text-on-surface-variant border-b-2 border-transparent" >
              Perfil da Instituição
            </Link>
            {' '}
            <Link href="/cliente/polos" className="pb-3 text-label-lg font-label-lg text-on-surface-variant border-b-2 border-transparent" >
              Unidades e Polos
            </Link>
            {' '}
            <Link href="/cliente/conta-credenciais" className="pb-3 text-label-lg font-label-lg text-primary border-b-2 border-primary font-semibold" >
              Credenciais de API
            </Link>
            {' '}
            <a className="pb-3 text-label-lg font-label-lg text-on-surface-variant border-b-2 border-transparent" data-soon="1" href="#">
              Auditoria e Logs
            </a>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Chaves de API Ativas
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Gerencie tokens de acesso para integração com sistemas acadêmicos (ERP/LMS).
                  </p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg font-label-lg cursor-pointer" data-href="/estados/conta-credenciais--confirmar" type="button">
                  <span className="material-symbols-outlined text-lg" data-icon="add">
                    add
                  </span>
                  {' '}
                  Gerar nova credencial
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant text-label-md font-label-md text-on-surface-variant">
                      <th className="py-3 pr-4">
                        Nome / Descrição
                      </th>
                      <th className="py-3 px-4">
                        Client ID
                      </th>
                      <th className="py-3 px-4">
                        Status
                      </th>
                      <th className="py-3 pl-4 text-right">
                        Criada em
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-body-md font-body-md">
                    <tr>
                      <td className="py-4 pr-4 font-medium text-on-surface">
                        Integração Secretaria Matriz
                      </td>
                      <td className="py-4 px-4 font-mono text-body-sm text-on-surface-variant">
                        dv_live_44b2c9e1f0a8d7c6
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
                          Ativa
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right text-on-surface-variant">
                        Hoje, 14:32
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-medium text-on-surface">
                        Sincronização Polo Campinas
                      </td>
                      <td className="py-4 px-4 font-mono text-body-sm text-on-surface-variant">
                        dv_live_91a0b3c4d5e6f789
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
                          Ativa
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right text-on-surface-variant">
                        12/02/2025
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm">
              <h3 className="font-title-md text-title-md text-on-surface mb-2">
                Documentação da API
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Consulte os endpoints de versionamento e envio em lote de documentos escolares.
              </p>
              <a className="inline-flex items-center gap-1.5 text-label-lg font-label-lg text-primary" data-soon="1" href="#">
                Acessar referência v2
                {' '}
                <span className="material-symbols-outlined text-base" data-icon="open_in_new">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-surface-container-low dark:bg-inverse-surface docked full-width mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
          <div className="flex items-center gap-2 text-title-md font-title-md text-on-surface dark:text-inverse-on-surface">
            <span>
              DocVers
            </span>
            {' '}
            <span className="text-body-sm font-body-sm text-on-surface-variant ml-2">
              © 2025 DocVers. Todos os direitos reservados.
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-label-md font-label-md text-on-surface-variant dark:text-surface-variant">
            <Link href="/servicos" >
              Serviços
            </Link>
            {' '}
            <Link href="/planos" >
              Planos
            </Link>
            {' '}
            <Link href="/contato" >
              Contato
            </Link>
            {' '}
            <Link href="/legal#termos" >
              Termos de Uso
            </Link>
            {' '}
            <Link href="/legal#privacidade" >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>
      <div className="fixed inset-0 z-40 bg-on-surface/40 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6" id="modal-backdrop">
        <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-lg rounded-xl border border-outline-variant shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200" id="credentials-modal" role="dialog">
          <div className="px-6 pt-6 pb-4 border-b border-outline-variant/60">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
                <span className="material-symbols-outlined text-base" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
                {' '}
                Sucesso
              </span>
              {' '}
              <button aria-label="Fechar" className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/cliente/conta-credenciais" id="close-modal-icon" type="button">
                <span className="material-symbols-outlined text-xl" data-icon="close">
                  close
                </span>
              </button>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
              Novas credenciais geradas
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Utilize as chaves abaixo para autenticar suas requisições na API do DocVers.
            </p>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5">
                Client ID
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-surface-container-low border border-outline-variant rounded-lg px-3.5 py-2.5 font-mono text-body-md text-on-surface select-all overflow-x-auto">
                  <span id="client-id-value">
                    dv_live_44b2c9e1f0a8d7c6
                  </span>
                </div>
                <button className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary/30 text-label-lg font-label-lg transition-all shrink-0" onClick={(e) => { w().copyToClipboard('client-id-value', e.currentTarget); }} title="Copiar Client ID" type="button">
                  <span className="material-symbols-outlined text-lg" data-icon="content_copy">
                    content_copy
                  </span>
                  {' '}
                  <span className="copy-label">
                    Copiar
                  </span>
                </button>
              </div>
            </div>
            <div className="bg-primary-fixed/40 border border-primary/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-label-md text-label-md text-on-primary-fixed-variant font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base" data-icon="key">
                    key
                  </span>
                  {' '}
                  Client Secret
                </label>
                {' '}
                <span className="text-label-sm font-label-sm text-primary bg-surface-container-lowest px-2 py-0.5 rounded-md border border-primary/20">
                  Exibição única
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-surface-container-lowest border border-primary/30 rounded-lg px-3.5 py-2.5 font-mono text-body-md text-on-surface select-all overflow-x-auto">
                  <span id="client-secret-value">
                    dv_sec_9f8e7d6c5b4a3210fedcba9876543210
                  </span>
                </div>
                <button className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary/30 text-label-lg font-label-lg transition-all shrink-0" onClick={(e) => { w().copyToClipboard('client-secret-value', e.currentTarget); }} title="Copiar Client Secret" type="button">
                  <span className="material-symbols-outlined text-lg" data-icon="content_copy">
                    content_copy
                  </span>
                  {' '}
                  <span className="copy-label">
                    Copiar
                  </span>
                </button>
              </div>
              <div className="flex items-start gap-2.5 bg-tertiary-fixed/60 border border-tertiary-fixed-dim rounded-lg p-3 text-on-tertiary-fixed-variant">
                <span className="material-symbols-outlined text-lg shrink-0 mt-0.5" data-icon="warning" style={{ fontVariationSettings: "'FILL' 1" }}>
                  warning
                </span>
                <p className="font-body-sm text-body-sm leading-relaxed">
                  Este segredo será exibido apenas esta vez. Após fechar esta janela, não será possível recuperá-lo.
                </p>
              </div>
            </div>
            <label className="flex items-start gap-3 cursor-pointer group pt-1">
              <input className="mt-0.5 w-4 h-4 rounded border-outline text-primary-container focus:ring-2 focus:ring-primary/30 cursor-pointer" id="confirm-checkbox" type="checkbox" />
              {' '}
              <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">
                Copiei o segredo e guardei em local seguro
              </span>
            </label>
          </div>
          <div className="px-6 py-4 bg-surface-container-low/60 border-t border-outline-variant/60 flex items-center justify-end gap-3">
            <button className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 active:scale-[0.98] transition-all cursor-pointer" data-href="/cliente/conta-credenciais" id="concluir-btn" type="button">
              Concluir
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
