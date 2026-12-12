'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    // Password visibility toggle
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');

    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      eyeIcon.textContent = isPassword ? 'visibility_off' : 'visibility';
    });

    // CNPJ input mask (00.000.000/0000-00)
    const cnpjInput = document.getElementById('cnpj');
    cnpjInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\\D/g, '');
      if (value.length > 14) value = value.slice(0, 14);
      value = value.replace(/^(\\d{2})(\\d)/, '$1.$2');
      value = value.replace(/^(\\d{2})\\.(\\d{3})(\\d)/, '$1.$2.$3');
      value = value.replace(/\\.(\\d{3})(\\d)/, '.$1/$2');
      value = value.replace(/(\\d{4})(\\d)/, '$1-$2');
      e.target.value = value;
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface text-on-surface min-h-screen antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
        <section className="lg:col-span-5 bg-surface-container-lowest flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 lg:py-12 border-r border-outline-variant">
          <div className="w-full max-w-md mx-auto">
            <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none" >
              <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  folder_managed
                </span>
              </div>
              <span className="font-title-lg text-title-lg text-on-surface tracking-tight">
                DocVers
              </span>
            </Link>
          </div>
          <div className="w-full max-w-md mx-auto my-auto py-10">
            <div className="mb-8">
              <h1 className="font-headline-md text-headline-md text-on-surface mb-2">
                Entrar na DocVers
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Acesse o portal da sua instituição de ensino
              </p>
            </div>
            <form action="#" className="space-y-5" data-next="/cliente/visao-geral" method="POST">
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj">
                  CNPJ
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">
                      domain
                    </span>
                  </div>
                  <input className="w-full h-10 pl-10 pr-4 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all duration-150" id="cnpj" inputMode="numeric" maxLength={18} name="cnpj" placeholder="00.000.000/0000-00" required type="text" />
                </div>
              </div>
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="password">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">
                      lock
                    </span>
                  </div>
                  <input className="w-full h-10 pl-10 pr-11 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all duration-150" id="password" name="password" placeholder="Digite sua senha" required type="password" />
                  {' '}
                  <button aria-label="Mostrar ou ocultar senha" className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-primary transition-colors duration-150 focus:outline-none" id="togglePassword" type="button">
                    <span className="material-symbols-outlined text-[20px]" id="eyeIcon">
                      visibility
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none" htmlFor="remember">
                  <input className="w-4 h-4 rounded border-outline text-primary-container focus:ring-primary-fixed focus:ring-2 cursor-pointer" id="remember" name="remember" type="checkbox" />
                  {' '}
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Lembrar de mim
                  </span>
                </label>
                {' '}
                <Link href="/esqueci-senha" className="font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors duration-150" >
                  Esqueci minha senha
                </Link>
              </div>
              <div className="pt-2">
                <button className="w-full h-11 bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2" type="submit">
                  <span>
                    Entrar
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
            <p className="mt-8 text-center font-body-md text-body-md text-on-surface-variant">
              Ainda não é cliente?
              {' '}
              <Link href="/contratar" className="font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors duration-150 ml-1" >
                Contratar
              </Link>
            </p>
          </div>
          <div className="w-full max-w-md mx-auto">
            <p className="font-body-sm text-body-sm text-outline">
              © 2025 DocVers. Gestão documental para instituições de ensino.
            </p>
          </div>
        </section>
        <section className="hidden lg:flex lg:col-span-7 bg-surface-container-low relative flex-col items-center justify-center p-12 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-40" style={{ backgroundImage: "radial-gradient(#c5c5d4 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
          <div className="relative z-10 w-full max-w-xl flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {' '}
              <span className="font-label-md text-label-md text-on-surface">
                Matriz &amp; Polos sincronizados em tempo real
              </span>
            </div>
            <div className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6 mb-8">
              <img alt="" className="w-full h-72 object-contain rounded-lg bg-surface-container-low" data-alt="A clean, modern flat vector institutional illustration depicting secure educational document management for a school network. The composition shows structured digital folders, cloud synchronization arrows, a hierarchical tree connecting a central Matriz building to distributed Polos campuses, and a prominent security shield badge. The visual style is minimalist corporate SaaS with crisp lines, soft indigo, slate, and teal accents on a bright light-mode background." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN90F8mB97_EUDtYmWwksMTO2ihUm9Bav7O6FTEZoY5Ww_qyxY2wpjC-TB64Ic0p7Ev6yR0QoQl7UqlhsDW6Nv6tUSbnx5AM-3un2aqRmKt14NaznoJdXZ00nbzKM_RlN9a6qXE_cHMV-gSp_jcF4Jv2CVPX0kMNGCl9CniUTV-RES_g4m-riCS4hyhEq6AdCsEWZGzzoMuVO9fRoD7fTzKSuffKGRuBZtLp0P" />
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">
              Controle, versionamento e conformidade em um só lugar
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Centralize documentos oficiais da Matriz e distribua atualizações seguras para todos os Polos com trilha de auditoria completa.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
