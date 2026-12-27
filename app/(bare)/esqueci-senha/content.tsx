'use client';

import Aviso from '@/components/Aviso';
import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    (function () {
      const cnpjInput = document.getElementById('cnpj');
      const form = document.getElementById('recovery-form');
      const errorEl = document.getElementById('cnpj-error');
      const successEl = document.getElementById('recovery-success');

      function formatCNPJ(value) {
        const digits = value.replace(/\\D/g, '').slice(0, 14);
        return digits
          .replace(/^(\\d{2})(\\d)/, '$1.$2')
          .replace(/^(\\d{2})\\.(\\d{3})(\\d)/, '$1.$2.$3')
          .replace(/\\.(\\d{3})(\\d)/, '.$1/$2')
          .replace(/(\\d{4})(\\d)/, '$1-$2');
      }

      cnpjInput.addEventListener('input', function (e) {
        e.target.value = formatCNPJ(e.target.value);
        if (!errorEl.classList.contains('hidden')) {
          errorEl.classList.add('hidden');
          cnpjInput.classList.remove('border-error', 'focus:border-error');
        }
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const digits = cnpjInput.value.replace(/\\D/g, '');
        if (digits.length !== 14) {
          errorEl.classList.remove('hidden');
          cnpjInput.classList.add('border-error', 'focus:border-error');
          cnpjInput.focus();
          return;
        }
        errorEl.classList.add('hidden');
        cnpjInput.classList.remove('border-error', 'focus:border-error');
        successEl.classList.remove('hidden');
      });
    })();
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        <section className="lg:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24 bg-surface-container-lowest">
          <header className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none" >
              <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]" data-icon="folder_managed">
                  folder_managed
                </span>
              </div>
              <span className="font-title-lg text-title-lg text-on-surface tracking-tight font-bold">
                DocVers
              </span>
            </Link>
          </header>
          <div className="w-full max-w-md mx-auto my-auto py-12">
            <Link href="/entrar" className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors duration-150 mb-6" >
              <span>
                ← Voltar para o login
              </span>
            </Link>
            <div className="space-y-2 mb-8">
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile sm:font-headline-lg sm:text-headline-lg text-on-surface">
                Esqueci minha senha
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Informe o CNPJ da instituição para receber as instruções de recuperação no e-mail cadastrado.
              </p>
            </div>
            <Aviso>A recuperação de senha online ainda não está disponível. Fale com o suporte.</Aviso>
<form className="space-y-6" id="recovery-form" noValidate>
<fieldset disabled className="space-y-6 disabled:opacity-60">
              <div className="space-y-1.5">
                <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="cnpj">
                  CNPJ
                </label>
                <div className="relative">
                  <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all duration-150" id="cnpj" inputMode="numeric" maxLength={18} name="cnpj" placeholder="00.000.000/0000-00" required type="text" />
                </div>
                <p className="hidden font-label-md text-label-md text-error pt-1" id="cnpj-error">
                  Informe um CNPJ válido com 14 dígitos.
                </p>
              </div>
              <button className="w-full h-11 px-5 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-fixed focus:ring-offset-2 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2" type="submit">
                <span>
                  Enviar instruções
                </span>
              </button>
            </fieldset>
</form>
            <div className="hidden mt-6 p-4 rounded-xl bg-surface-container-low border border-outline-variant flex items-start gap-3" id="recovery-success">
              <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5" data-icon="mark_email_read">
                mark_email_read
              </span>
              <div className="space-y-1">
                <p className="font-label-lg text-label-lg text-on-surface">
                  Instruções enviadas
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Se o CNPJ estiver cadastrado, você receberá um e-mail com o link para redefinir sua senha.
                </p>
              </div>
            </div>
          </div>
          <footer className="pt-6 border-t border-outline-variant/60 flex items-center justify-between">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              © 2025 DocVers
            </span>
            {' '}
            <span className="inline-flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {' '}
              Ambiente seguro
            </span>
          </footer>
        </section>
        <aside className="hidden lg:flex lg:col-span-6 bg-surface-container-low border-l border-outline-variant flex-col justify-between p-12 xl:p-16 relative overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label-md text-label-md text-primary shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {' '}
              Gestão Documental Escolar
            </span>
          </div>
          <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-lg mx-auto">
            <div className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm mb-8">
              <img alt="" className="w-full h-72 object-contain rounded-lg" data-alt="A clean, flat vector-style corporate illustration for an educational document management SaaS platform. It depicts a central institutional school building connected by neat geometric lines to smaller campus buildings, surrounded by organized digital folders, versioned document sheets, and subtle teal verification checkmarks. The color palette uses crisp white surfaces, deep indigo accents, soft slate borders, and calm teal highlights in a bright, minimalist light-mode aesthetic." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj9yEX7Rp7JRYKiwHzSprrJcmLtWAUejJvUoVbbUlhwX2LSpUw9lZBg0VxvWuEaHPrbPw09pYI9hCcDMO1RaYHjcmO5z75u_if22_KiZwgmlJPLx-AFccPTEOCAmg1WBQGvE9pTbc-8MWG-1jmuoQ651z1QMYENLXqo6Nt8AYEIgwj9qAHmCf7I9wllPCi-y9FxgkgLAfgMS1fOdTIChZiYsEltE21ekF25NgI" />
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-3">
              Controle centralizado entre Matriz e Polos
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Mantenha atas, regimentos e documentos acadêmicos versionados, auditáveis e acessíveis com segurança para toda a rede de ensino.
            </p>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-outline-variant/60">
            <div>
              <p className="font-title-md text-title-md text-on-surface">
                100%
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Rastreabilidade
              </p>
            </div>
            <div>
              <p className="font-title-md text-title-md text-on-surface">
                LGPD
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Conformidade
              </p>
            </div>
            <div>
              <p className="font-title-md text-title-md text-on-surface">
                Multi-Polo
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Sincronização
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
