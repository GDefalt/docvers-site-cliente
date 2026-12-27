'use client';

import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    document.querySelectorAll('[data-toggle-password]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-toggle-password');
        var input = document.getElementById(targetId);
        var icon = btn.querySelector('.material-symbols-outlined');
        if (!input || !icon) return;
        if (input.type === 'password') {
          input.type = 'text';
          icon.textContent = 'visibility_off';
        } else {
          input.type = 'password';
          icon.textContent = 'visibility';
        }
      });
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; vertical-align: middle; }`}</style>
      <main className="flex-1 p-6 space-y-6 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant">
            <p className="font-label-md text-label-md text-on-surface-variant">
              Polos Ativos
            </p>
            <p className="font-headline-md text-headline-md text-on-surface mt-1">
              11
            </p>
          </div>
          <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant">
            <p className="font-label-md text-label-md text-on-surface-variant">
              Documentos Sincronizados
            </p>
            <p className="font-headline-md text-headline-md text-on-surface mt-1">
              1.482
            </p>
          </div>
          <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant">
            <p className="font-label-md text-label-md text-on-surface-variant">
              Pendências de Revisão
            </p>
            <p className="font-headline-md text-headline-md text-on-surface mt-1">
              3
            </p>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
          <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
            <h2 className="font-title-md text-title-md text-on-surface">
              Unidades Conectadas
            </h2>
          </div>
          <div className="divide-y divide-outline-variant">
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    apartment
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Polo Paulista - SP
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    CNPJ 14.289.410/0002-15
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                Ativo
              </span>
            </div>
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    apartment
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Polo Barra - RJ
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    CNPJ 14.289.410/0003-04
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                Ativo
              </span>
            </div>
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    apartment
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Polo Savassi - BH
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    CNPJ 14.289.410/0004-87
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                Ativo
              </span>
            </div>
          </div>
        </div>
      </main>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-sm" id="modal-backdrop">
        <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-[520px] bg-surface-container-lowest rounded-xl border border-outline-variant shadow-2xl overflow-hidden" role="dialog">
          <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  add_business
                </span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Novo polo
              </h2>
            </div>
            <button aria-label="Fechar modal" className="w-8 h-8 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface flex items-center justify-center transition-colors cursor-pointer" data-href="/cliente/polos" id="close-modal-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <form className="p-6 space-y-5" data-next="/cliente/polos" noValidate>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="nome-polo">
                Nome do polo
              </label>
              {' '}
              <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="nome-polo" type="text" defaultValue="Polo Centro - Santos" />
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj-polo">
                CNPJ
              </label>
              <div className="relative">
                <input aria-describedby="cnpj-error" aria-invalid="true" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-error font-body-md text-body-md text-on-surface focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="cnpj-polo" type="text" defaultValue="12.345.678/0001-99" />
                {' '}
                <span className="material-symbols-outlined text-error text-[18px] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  error
                </span>
              </div>
              <p className="mt-1.5 font-label-md text-label-md text-error flex items-center gap-1" id="cnpj-error">
                CNPJ inválido. Verifique os dígitos informados.
              </p>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="senha-inicial">
                Senha inicial
              </label>
              <div className="relative">
                <input className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="senha-inicial" type="password" defaultValue="DocVers@2025" />
                {' '}
                <button aria-label="Mostrar ou ocultar senha inicial" className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-on-surface-variant hover:text-on-surface transition-colors" data-toggle-password="senha-inicial" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    visibility
                  </span>
                </button>
              </div>
              <p className="mt-1.5 font-body-sm text-body-sm text-on-surface-variant">
                Mínimo de 8 caracteres, incluindo letra maiúscula, número e símbolo.
              </p>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="confirmar-senha">
                Confirmar senha
              </label>
              <div className="relative">
                <input aria-describedby="confirmar-senha-error" aria-invalid="true" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-error font-body-md text-body-md text-on-surface focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="confirmar-senha" type="password" defaultValue="DocVers@2024" />
                {' '}
                <button aria-label="Mostrar ou ocultar confirmação de senha" className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-on-surface-variant hover:text-on-surface transition-colors" data-toggle-password="confirmar-senha" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    visibility
                  </span>
                </button>
              </div>
              <p className="mt-1.5 font-label-md text-label-md text-error" id="confirmar-senha-error">
                As senhas não conferem.
              </p>
            </div>
          </form>
          <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-end gap-3">
            <button className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant font-label-lg text-label-lg text-on-surface hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/cliente/polos" id="cancel-modal-btn" type="button">
              Cancelar
            </button>
            {' '}
            <button className="px-4 py-2 rounded-lg bg-primary-container font-label-lg text-label-lg text-on-primary hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed" type="submit">
              Criar polo
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
