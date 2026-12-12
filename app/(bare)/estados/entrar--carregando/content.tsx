'use client';

import Link from 'next/link';

export default function Content() {
  return (
    <div className="dv-page bg-surface text-on-surface antialiased min-h-screen flex flex-col lg:flex-row">
      <main className="w-full lg:w-1/2 min-h-screen flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20 bg-surface-container-lowest">
        <div className="w-full max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[22px]" data-icon="folder_managed">
                folder_managed
              </span>
            </div>
            <span className="font-title-lg text-title-lg text-on-surface tracking-tight">
              DocVers
            </span>
          </div>
          <div className="mb-8">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile lg:font-headline-lg lg:text-headline-lg text-on-surface mb-2">
              Entrar na DocVers
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Acesse o portal da sua instituição de ensino
            </p>
          </div>
          <form aria-busy="true" className="space-y-5" onSubmit={(e) => { e.preventDefault(); }}>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj">
                CNPJ
              </label>
              <div className="relative">
                <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface-variant font-body-md text-body-md cursor-not-allowed opacity-75 focus:outline-none" disabled id="cnpj" name="cnpj" type="text" defaultValue="12.345.678/0001-90" />
              </div>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="senha">
                Senha
              </label>
              <div className="relative">
                <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface-variant font-body-md text-body-md cursor-not-allowed opacity-75 focus:outline-none tracking-widest" disabled id="senha" name="senha" type="password" defaultValue="••••••••••••" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 cursor-not-allowed opacity-75">
                <input defaultChecked className="w-4 h-4 rounded border-outline-variant text-primary-container focus:ring-0 cursor-not-allowed" disabled type="checkbox" />
                {' '}
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Lembrar de mim
                </span>
              </label>
              {' '}
              <Link href="/esqueci-senha" className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors pointer-events-none opacity-60" >
                Esqueci minha senha
              </Link>
            </div>
            <button className="w-full h-11 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2.5 opacity-90 cursor-wait shadow-sm transition-all" disabled type="submit">
              <span className="material-symbols-outlined text-[20px] animate-spin" data-icon="progress_activity">
                progress_activity
              </span>
              {' '}
              <span>
                Entrando...
              </span>
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-outline-variant/60 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Ainda não é cliente?
              {' '}
              <Link href="/contratar" className="font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors ml-1" >
                Contratar
              </Link>
            </p>
          </div>
        </div>
      </main>
      <aside className="hidden lg:flex lg:w-1/2 bg-surface-container-low border-l border-outline-variant/60 flex-col justify-between p-12 relative overflow-hidden">
        <div className="max-w-lg mx-auto my-auto w-full flex flex-col items-center text-center">
          <div className="w-full rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm mb-8">
            <img alt="" className="w-full h-80 object-cover" data-alt="A clean, flat vector-style institutional illustration representing a centralized educational document management network. A central headquarters building labeled Matriz connects via crisp teal and indigo lines to three smaller satellite campus buildings labeled Polos, surrounded by floating organized folders, versioned document sheets, and subtle checkmark badges. The color palette uses pure white, soft slate-indigo backgrounds, deep indigo primary accents, and calm teal highlights in a bright, modern, minimalist corporate SaaS aesthetic." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr3I4o85vDrjRHJwcvPVxoPzSrSOdFushC_mRbng8_wfaBQ5ZqiP-21Yrl4JXa8O0AXnsEK8YFnec2-pFg7eu5K73fPWRXKYSZXAcDTmUC8Sq3pJ2JkwFQ-qSGnQI0lUfB7VvifNChHgF2e2LLjGUIPaAd_kTlS6RTLWgZm-sl8E-wU-UEyUN_PgP-83BDZU15vBziGUJcs39kRzTKmWVyF6V86N1rWj4P6LSM" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {' '}
            <span>
              Gestão Documental Matriz &amp; Polos
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">
            Conformidade e versionamento em um só lugar
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Centralize documentos oficiais, acompanhe históricos de revisão e mantenha todas as unidades da sua instituição sincronizadas com segurança.
          </p>
        </div>
        <div className="text-center">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2025 DocVers. Todos os direitos reservados.
          </p>
        </div>
      </aside>
    </div>
  );
}
