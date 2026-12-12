'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    const toggleBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggle-password-icon');

    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      toggleIcon.textContent = isPassword ? 'visibility_off' : 'visibility';
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface text-on-surface antialiased min-h-screen flex flex-col lg:flex-row">
      <style>{`.dv-page { font-family: 'Inter', sans-serif; } .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="w-full lg:w-1/2 min-h-screen bg-surface-container-lowest flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
        <div className="w-full max-w-md mx-auto">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-8 group focus:outline-none" >
            <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[20px]">
                folder_managed
              </span>
            </div>
            <span className="font-title-lg text-title-lg text-on-surface tracking-tight font-bold">
              DocVers
            </span>
          </Link>
          <div className="mb-6">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
              Entrar na DocVers
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Acesse o portal da sua instituição de ensino
            </p>
          </div>
          <div className="mb-6 p-3.5 rounded-lg bg-error-container border border-error/30 flex items-start gap-3" role="alert">
            <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
              error
            </span>
            <p className="font-body-sm text-body-sm text-on-error-container font-medium">
              CNPJ ou senha incorretos. Verifique seus dados e tente novamente.
            </p>
          </div>
          <form action="#" className="space-y-5" method="POST" noValidate>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj">
                CNPJ
              </label>
              {' '}
              <input aria-invalid="true" className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-error text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="cnpj" name="cnpj" placeholder="00.000.000/0000-00" type="text" defaultValue="12.345.678/0001-90" />
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="password">
                Senha
              </label>
              <div className="relative">
                <input aria-invalid="true" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-error text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="password" name="password" placeholder="Digite sua senha" type="password" defaultValue="••••••••••••" />
                {' '}
                <button aria-label="Mostrar ou ocultar senha" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface focus:outline-none" id="toggle-password" type="button">
                  <span className="material-symbols-outlined text-[20px]" id="toggle-password-icon">
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input className="w-4 h-4 rounded border-outline-variant text-primary-container focus:ring-2 focus:ring-primary-fixed focus:ring-offset-0" name="remember" type="checkbox" />
                {' '}
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Lembrar de mim
                </span>
              </label>
              {' '}
              <Link href="/esqueci-senha" className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" >
                Esqueci minha senha
              </Link>
            </div>
            <button className="w-full h-11 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2 active:scale-[0.99] transition-all" type="submit">
              <span>
                Entrar
              </span>
              {' '}
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-outline-variant/60 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Ainda não é cliente?
              {' '}
              <Link href="/contratar" className="font-label-lg text-label-lg text-primary hover:text-primary-container ml-1 transition-colors" >
                Contratar
              </Link>
            </p>
          </div>
        </div>
      </main>
      <aside className="hidden lg:flex lg:w-1/2 bg-surface-container-low border-l border-outline-variant/60 flex-col justify-between p-12 xl:p-16 relative overflow-hidden">
        <div className="relative z-10 max-w-lg mx-auto my-auto w-full">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm mb-8">
            <img alt="" className="w-full h-64 object-contain rounded-lg bg-surface" data-alt="A clean, flat vector-style institutional illustration representing a Brazilian educational network with a central Matriz building connected to distributed Polo campuses via subtle geometric lines, surrounded by organized digital folders and verified document cards. The visual style is corporate modern with minimalist restraint, using a crisp light-mode palette of deep Indigo, soft Slate, and Teal accents on a bright white background, evoking trust and structured clarity." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWa1IDrx1gSq1ryzbJnvAH7X7Q56KIgODFemBx8tUyoUMieBn49O_yaLGaaHpmQANVnza_UY4X_CpQe1MpgBfWt_hYB0MeOp4ailPaV0ouadARj6dkF0xk_ghs3Ql3WVbcVofyrqhSLyBXUTkV2O9Xzi49AsbgIHwn2xpL1k5Ft-92FT2js0PvwB5s62_vhrEsIvJml7LSGuIe7BMS1fPvmfv_bmfvUhgdiI79" />
          </div>
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {' '}
              <span>
                Gestão Documental Educacional
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Centralize a Matriz e integre todos os Polos com segurança.
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Versionamento automático, trilha de auditoria completa e controle de acesso para secretarias acadêmicas e compliance.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant/60 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  domain
                </span>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">
                    Matriz &amp; Polos
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Sincronização em tempo real
                  </p>
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant/60 flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  verified_user
                </span>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">
                    Conformidade MEC
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Auditoria e rastreabilidade
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
