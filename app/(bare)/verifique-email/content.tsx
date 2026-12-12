'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    (function () {
      const btn = document.getElementById('resend-btn');
      const label = document.getElementById('resend-label');
      let seconds = 45;

      const timer = setInterval(() => {
        seconds -= 1;
        if (seconds > 0) {
          label.textContent = \`Reenviar (\${seconds}s)\`;
        } else {
          clearInterval(timer);
          btn.disabled = false;
          btn.classList.remove('opacity-70', 'cursor-not-allowed', 'text-on-surface-variant');
          btn.classList.add('text-primary', 'hover:bg-surface-container-low', 'cursor-pointer', 'active:scale-[0.98]');
          label.textContent = 'Reenviar e-mail';
        }
      }, 1000);
    })();
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-background text-on-background antialiased min-h-screen flex flex-col">
      <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12">
        <section className="lg:col-span-6 flex flex-col justify-between bg-surface-container-lowest px-6 py-8 sm:px-12 lg:px-16 xl:px-24">
          <header className="w-full max-w-md mx-auto lg:mx-0">
            <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg" >
              <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]" data-icon="folder_managed">
                  folder_managed
                </span>
              </div>
              <span className="text-title-lg font-title-lg text-on-surface tracking-tight font-bold">
                DocVers
              </span>
            </Link>
          </header>
          <div className="w-full max-w-md mx-auto lg:mx-0 my-auto py-12">
            <div className="w-14 h-14 rounded-xl bg-primary-fixed text-primary flex items-center justify-center mb-6 border border-surface-variant">
              <span className="material-symbols-outlined text-[28px]" data-icon="mark_email_read" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>
                mark_email_read
              </span>
            </div>
            <h1 className="text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg text-on-surface mb-3">
              Verifique seu e-mail
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed mb-8">
              Enviamos as instruções de recuperação de senha para o e-mail institucional cadastrado:
              {' '}
              <span className="font-semibold text-on-surface break-all">
                c***@colegiohorizonte.edu.br
              </span>
            </p>
            <div className="space-y-4">
              <button className="w-full h-11 px-5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant text-label-lg font-label-lg flex items-center justify-center gap-2 opacity-70 cursor-not-allowed transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" disabled id="resend-btn" type="button">
                <span className="material-symbols-outlined text-[18px]" data-icon="schedule">
                  schedule
                </span>
                {' '}
                <span id="resend-label">
                  Reenviar (45s)
                </span>
              </button>
              <p className="text-body-sm font-body-sm text-on-surface-variant text-center">
                Não recebeu? Verifique sua caixa de spam.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-outline-variant">
              <Link href="/entrar" className="inline-flex items-center gap-1.5 text-label-lg font-label-lg text-primary hover:text-primary-container transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded" >
                <span>
                  ← Voltar para o login
                </span>
              </Link>
            </div>
          </div>
          <footer className="w-full max-w-md mx-auto lg:mx-0">
            <p className="text-body-sm font-body-sm text-outline">
              DocVers • Gestão documental para Matriz e Polos
            </p>
          </footer>
        </section>
        <aside className="hidden lg:flex lg:col-span-6 bg-surface-container-low border-l border-outline-variant flex-col justify-between p-12 xl:p-16 relative overflow-hidden">
          <div className="max-w-lg mx-auto my-auto w-full flex flex-col items-center text-center">
            <div className="w-full aspect-[4/3] rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm p-6 flex items-center justify-center mb-8 overflow-hidden">
              <img alt="" className="w-full h-full object-contain rounded-lg" data-alt="A clean, modern flat vector-style institutional illustration on a crisp white background depicting a central school headquarters building connected by subtle geometric network lines to three smaller regional campus buildings, surrounded by floating organized document folders and verified checkmarks. The color palette uses deep indigo, soft periwinkle, and calm teal accents in a bright, minimalist corporate SaaS aesthetic." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQpO3eMmIoWjm_wQktgWG6lO9IP01xhSUhSrfLhwy1-xEFsGLAYgOTZqpXAhIx1x_ywLqe5uC5BkJWQylJYiuoKAeilVTPRqlWT_fkr20pjS5IJa7-qOsOvPhmW2ThDhNjDcrzGs2I2gVnxQcxLfAsz7lP7hhZz5xDJntRv0SzWRRVvOn2sGb-Q1DmGvJRw9Ql2Qqgqnrk_tsZHkfi2WWRhQPX98ll0_-0xDlf" />
            </div>
            <div className="space-y-2 max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-md font-label-md mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {' '}
                <span>
                  Sincronização Matriz &amp; Polos
                </span>
              </div>
              <h2 className="text-headline-sm font-headline-sm text-on-surface">
                Segurança e rastreabilidade em cada documento
              </h2>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Mantenha regimentos, atas e históricos escolares versionados e acessíveis para toda a rede educacional com controle de auditoria.
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
