'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const backdrop = document.getElementById('mobile-drawer-backdrop');

    function openDrawer() {
      mobileDrawer.classList.remove('hidden');
    }

    function closeDrawer() {
      mobileDrawer.classList.add('hidden');
    }
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl w-full mx-auto flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              Polos
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Gerencie as unidades acadêmicas conectadas à Matriz.
            </p>
          </div>
          <div>
            <button className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-4 py-2.5 rounded-lg font-label-lg text-label-lg shadow-sm transition-all duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/estados/polos--novo-polo" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              {' '}
              <span>
                Novo polo
              </span>
            </button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center py-6">
          <div className="w-full max-w-xl bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-8 sm:p-10 text-center flex flex-col items-center">
            <div className="w-48 h-36 mb-6 rounded-lg overflow-hidden bg-surface-container-low flex items-center justify-center p-2">
              <img alt="" className="w-full h-full object-contain" data-alt="A clean, minimalist flat vector illustration in Institutional Clarity style depicting a central school headquarters building connected by subtle dotted lines to three smaller satellite campus buildings. The color palette uses soft slate whites, indigo blue accents, and calm teal connection nodes on a crisp light-mode background, evoking trust, academic organization, and modern SaaS precision." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFFr4_6037DbtDUd-lx_8xM3qVFwlHaGCcbN3GUGFOnHlMZd6jTjPqiiyUe11qCB9VeqLdrw4b737rdrhMq5KzadpAsCPi88tP-fAuVTOfN0jscv2bNXEuqnefo4FfWfFEQgPOyiIcl6T_6B95mZuMuGxc-2nXJxSAon0ATcu-QjoyV5zgPZj7Fw-TKYHstzxWPSbRGezpSM8F-MpHGTjtf5SEaD6l_s52OrYY" />
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
              Você ainda não criou nenhum polo
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-6 leading-relaxed">
              Os polos permitem organizar documentos por unidade acadêmica, delegar envios locais e manter o controle e a auditoria centralizados na Matriz.
            </p>
            <button className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-lg font-label-lg text-label-lg shadow-sm transition-all duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/estados/polos--novo-polo" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              {' '}
              <span>
                Novo polo
              </span>
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
