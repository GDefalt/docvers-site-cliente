'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const mobileDrawerBackdrop = document.getElementById('mobile-drawer-backdrop');

    // Show/hide password toggles
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        const icon = btn.querySelector('.material-symbols-outlined');
        if (!input || !icon) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        icon.textContent = isPassword ? 'visibility_off' : 'visibility';
      });
    });

    // Live password strength & checklist
    const newPasswordInput = document.getElementById('new-password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const confirmError = document.getElementById('confirm-error');
    const strengthLabel = document.getElementById('strength-label');
    const strengthBars = document.getElementById('strength-bars')?.children;
    const checklistItems = document.querySelectorAll('#password-checklist li');

    function updatePasswordUI() {
      const val = newPasswordInput.value;
      const rules = {
        length: val.length >= 8,
        case: /[a-z]/.test(val) && /[A-Z]/.test(val),
        number: /\\d/.test(val),
        special: /[^A-Za-z0-9]/.test(val)
      };

      let score = 0;
      checklistItems.forEach((item) => {
        const rule = item.getAttribute('data-rule');
        const passed = rules[rule];
        const icon = item.querySelector('.material-symbols-outlined');
        if (passed) {
          score++;
          item.classList.remove('text-on-surface-variant');
          item.classList.add('text-secondary');
          icon.textContent = 'check_circle';
          icon.style.fontVariationSettings = "'FILL' 1";
        } else {
          item.classList.remove('text-secondary');
          item.classList.add('text-on-surface-variant');
          icon.textContent = 'radio_button_unchecked';
          icon.style.fontVariationSettings = "'FILL' 0";
        }
      });

      const labels = ['Fraca', 'Fraca', 'Média', 'Boa', 'Forte'];
      strengthLabel.textContent = labels[score];
      strengthLabel.className = score >= 3 ? 'text-secondary font-semibold' : 'text-tertiary font-semibold';

      if (strengthBars) {
        Array.from(strengthBars).forEach((bar, idx) => {
          bar.className = 'h-1.5 rounded-full transition-colors duration-200 ' +
            (idx < score ? (score >= 3 ? 'bg-secondary' : 'bg-tertiary') : 'bg-surface-variant');
        });
      }
    }

    newPasswordInput?.addEventListener('input', updatePasswordUI);

    // Form submit feedback
    const form = document.getElementById('password-form');
    const saveFeedback = document.getElementById('save-feedback');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (newPasswordInput.value !== confirmPasswordInput.value) {
        confirmError.classList.remove('hidden');
        saveFeedback.classList.add('hidden');
        saveFeedback.classList.remove('flex');
        return;
      }
      confirmError.classList.add('hidden');
      saveFeedback.classList.remove('hidden');
      saveFeedback.classList.add('flex');
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; }`}</style>
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8 flex gap-6 lg:gap-8">
        <main className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">
              Conta
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant mt-1">
              Gerencie seus dados cadastrais, segurança de acesso, credenciais de API e assinatura institucional.
            </p>
          </div>
          <div className="border-b border-outline-variant/60 mb-6 overflow-x-auto">
            <nav aria-label="Abas da conta" className="flex gap-6 min-w-max">
              <Link href="/cliente/conta" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-colors" >
                Dados
              </Link>
              {' '}
              <Link href="/cliente/conta-seguranca" aria-current="page" className="pb-3 border-b-2 border-primary text-label-lg font-label-lg text-primary font-semibold" >
                Segurança
              </Link>
              {' '}
              <Link href="/cliente/conta-credenciais" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-colors" >
                Credenciais de API
              </Link>
              {' '}
              <Link href="/cliente/conta-plano" className="pb-3 border-b-2 border-transparent text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-colors" >
                Plano e faturas
              </Link>
            </nav>
          </div>
          <div className="space-y-6 max-w-3xl">
            <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-headline-sm font-headline-sm text-on-surface">
                    Alterar senha
                  </h2>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                    Escolha uma senha forte e exclusiva para proteger o acesso aos documentos da sua instituição.
                  </p>
                </div>
                <div className="hidden sm:flex w-10 h-10 rounded-lg bg-surface-container-low items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">
                    lock_reset
                  </span>
                </div>
              </div>
              <form className="space-y-5" id="password-form" noValidate>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="current-password">
                    Senha atual
                  </label>
                  <div className="relative">
                    <input autoComplete="current-password" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="current-password" type="password" defaultValue="••••••••••••" />
                    {' '}
                    <button aria-label="Mostrar ou ocultar senha atual" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors" data-toggle-password="current-password" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="new-password">
                    Nova senha
                  </label>
                  <div className="relative">
                    <input autoComplete="new-password" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="new-password" type="password" defaultValue="DocVers@2025!" />
                    {' '}
                    <button aria-label="Mostrar ou ocultar nova senha" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors" data-toggle-password="new-password" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-label-md font-label-md text-on-surface-variant">
                        Força da senha:
                        {' '}
                        <strong className="text-secondary font-semibold" id="strength-label">
                          Forte
                        </strong>
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2" id="strength-bars">
                      <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200"></div>
                      <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200"></div>
                      <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200"></div>
                      <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200"></div>
                    </div>
                  </div>
                  <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2" id="password-checklist">
                    <li className="flex items-center gap-2 text-body-sm font-body-sm text-secondary" data-rule="length">
                      <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {' '}
                      <span>
                        Mínimo de 8 caracteres
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-body-sm font-body-sm text-secondary" data-rule="case">
                      <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {' '}
                      <span>
                        Letra maiúscula e minúscula
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-body-sm font-body-sm text-secondary" data-rule="number">
                      <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {' '}
                      <span>
                        Pelo menos um número
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-body-sm font-body-sm text-secondary" data-rule="special">
                      <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {' '}
                      <span>
                        Caractere especial
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="confirm-password">
                    Confirmar nova senha
                  </label>
                  <div className="relative">
                    <input autoComplete="new-password" className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="confirm-password" type="password" defaultValue="DocVers@2025!" />
                    {' '}
                    <button aria-label="Mostrar ou ocultar confirmação de senha" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors" data-toggle-password="confirm-password" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                  <p className="hidden text-body-sm font-body-sm text-error mt-1.5" id="confirm-error">
                    As senhas não coincidem.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="hidden items-center gap-2 text-body-sm font-body-sm text-secondary" id="save-feedback">
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    {' '}
                    <span>
                      Senha atualizada com sucesso.
                    </span>
                  </div>
                  <div className="ml-auto">
                    <button className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg font-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed active:scale-[0.98] transition-all duration-150" type="submit">
                      Atualizar senha
                    </button>
                  </div>
                </div>
              </form>
            </section>
            <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-headline-sm font-headline-sm text-on-surface">
                    Sessões ativas
                  </h2>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                    Dispositivos conectados atualmente à sua conta DocVers.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/50">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      computer
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-title-md font-title-md text-on-surface">
                        Chrome • Windows
                      </span>
                      {' '}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/50 text-on-secondary-fixed-variant text-label-sm font-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Ativa agora
                      </span>
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">
                      São Paulo, SP
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      <footer className="bg-surface-container-low docked full-width border-t border-outline-variant mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="text-title-md font-title-md text-on-surface">
              DocVers
            </span>
            {' '}
            <span className="text-body-sm font-body-sm text-on-surface-variant">
              © 2025 DocVers. Todos os direitos reservados.
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/servicos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Serviços
            </Link>
            {' '}
            <Link href="/planos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Planos
            </Link>
            {' '}
            <Link href="/contato" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Contato
            </Link>
            {' '}
            <Link href="/legal#termos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Termos de Uso
            </Link>
            {' '}
            <Link href="/legal#privacidade" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Política de Privacidade
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
