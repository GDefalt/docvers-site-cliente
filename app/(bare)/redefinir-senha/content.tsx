'use client';

import Aviso from '@/components/Aviso';
import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    // Toggle password visibility
    function setupToggle(inputId, buttonId, iconId) {
      const input = document.getElementById(inputId);
      const button = document.getElementById(buttonId);
      const icon = document.getElementById(iconId);

      button.addEventListener('click', () => {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        icon.textContent = isPassword ? 'visibility_off' : 'visibility';
      });
    }

    setupToggle('newPassword', 'toggleNewPassword', 'newPasswordIcon');
    setupToggle('confirmPassword', 'toggleConfirmPassword', 'confirmPasswordIcon');

    // Password strength & checklist logic
    const newPasswordInput = document.getElementById('newPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const matchError = document.getElementById('matchError');
    const strengthLabel = document.getElementById('strengthLabel');

    const bars = [
      document.getElementById('bar-1'),
      document.getElementById('bar-2'),
      document.getElementById('bar-3'),
      document.getElementById('bar-4')
    ];

    function updateRequirement(id, met) {
      const el = document.getElementById(id);
      const icon = el.querySelector('.material-symbols-outlined');
      if (met) {
        icon.textContent = 'check_circle';
        icon.style.fontVariationSettings = "'FILL' 1";
        icon.classList.remove('text-outline');
        icon.classList.add('text-secondary');
        el.classList.remove('text-on-surface-variant');
        el.classList.add('text-on-surface');
      } else {
        icon.textContent = 'radio_button_unchecked';
        icon.style.fontVariationSettings = "'FILL' 0";
        icon.classList.remove('text-secondary');
        icon.classList.add('text-outline');
        el.classList.remove('text-on-surface');
        el.classList.add('text-on-surface-variant');
      }
    }

    function evaluatePassword() {
      const val = newPasswordInput.value;
      const hasLength = val.length >= 8;
      const hasUpper = /[A-Z]/.test(val);
      const hasNumber = /[0-9]/.test(val);
      const hasSpecial = /[^A-Za-z0-9]/.test(val);

      updateRequirement('req-length', hasLength);
      updateRequirement('req-upper', hasUpper);
      updateRequirement('req-number', hasNumber);
      updateRequirement('req-special', hasSpecial);

      const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

      bars.forEach((bar, idx) => {
        bar.classList.remove('bg-secondary', 'bg-tertiary-container', 'bg-error', 'bg-surface-container-high');
        if (idx < score) {
          if (score <= 1) bar.classList.add('bg-error');
          else if (score === 2) bar.classList.add('bg-tertiary-container');
          else bar.classList.add('bg-secondary');
        } else {
          bar.classList.add('bg-surface-container-high');
        }
      });

      strengthLabel.classList.remove('text-error', 'text-tertiary-container', 'text-secondary', 'text-on-surface-variant');
      if (val.length === 0) {
        strengthLabel.textContent = 'Força da senha: —';
        strengthLabel.classList.add('text-on-surface-variant');
      } else if (score <= 1) {
        strengthLabel.textContent = 'Força da senha: Fraca';
        strengthLabel.classList.add('text-error');
      } else if (score === 2) {
        strengthLabel.textContent = 'Força da senha: Média';
        strengthLabel.classList.add('text-tertiary-container');
      } else if (score === 3) {
        strengthLabel.textContent = 'Força da senha: Boa';
        strengthLabel.classList.add('text-secondary');
      } else {
        strengthLabel.textContent = 'Força da senha: Excelente';
        strengthLabel.classList.add('text-secondary');
      }
    }

    newPasswordInput.addEventListener('input', evaluatePassword);

    document.getElementById('resetPasswordForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (newPasswordInput.value !== confirmPasswordInput.value) {
        matchError.classList.remove('hidden');
        confirmPasswordInput.classList.add('border-error');
      } else {
        matchError.classList.add('hidden');
        confirmPasswordInput.classList.remove('border-error');
      }
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <div className="dv-page bg-surface text-on-surface antialiased min-h-screen flex flex-col lg:flex-row">
      <style>{`.dv-page { font-family: 'Inter', sans-serif; } .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; }`}</style>
      <main className="w-full lg:w-1/2 min-h-screen bg-surface-container-lowest flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24">
        <header className="flex items-center justify-between">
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
        </header>
        <div className="w-full max-w-md mx-auto my-auto py-10">
          <div className="mb-8">
            <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface mb-2">
              Redefinir senha
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Crie uma nova senha segura para acessar sua conta.
            </p>
          </div>
          <Aviso>A redefinição de senha online ainda não está disponível.</Aviso>
<form className="space-y-5" data-next="/entrar" id="resetPasswordForm" noValidate>
<fieldset disabled className="space-y-5 disabled:opacity-60">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="newPassword">
                Nova senha
              </label>
              <div className="relative">
                <input className="w-full h-10 pl-3.5 pr-11 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="newPassword" name="newPassword" placeholder="Digite sua nova senha" required type="password" defaultValue="DocVers@2025" />
                {' '}
                <button aria-label="Mostrar ou ocultar nova senha" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors focus:outline-none" id="toggleNewPassword" type="button">
                  <span className="material-symbols-outlined text-[20px]" id="newPasswordIcon">
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div aria-label="Força da senha" className="grid grid-cols-4 gap-2">
                <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200" id="bar-1"></div>
                <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200" id="bar-2"></div>
                <div className="h-1.5 rounded-full bg-secondary transition-colors duration-200" id="bar-3"></div>
                <div className="h-1.5 rounded-full bg-surface-container-high transition-colors duration-200" id="bar-4"></div>
              </div>
              <p className="font-label-md text-label-md text-secondary" id="strengthLabel">
                Força da senha: Boa
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/60 space-y-2.5">
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                Requisitos da senha
              </p>
              <ul className="space-y-2" id="requirementsList">
                <li className="flex items-center gap-2.5 font-body-sm text-body-sm text-on-surface" id="req-length">
                  <span className="material-symbols-outlined text-[18px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Mínimo de 8 caracteres
                  </span>
                </li>
                <li className="flex items-center gap-2.5 font-body-sm text-body-sm text-on-surface" id="req-upper">
                  <span className="material-symbols-outlined text-[18px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Pelo menos uma letra maiúscula
                  </span>
                </li>
                <li className="flex items-center gap-2.5 font-body-sm text-body-sm text-on-surface" id="req-number">
                  <span className="material-symbols-outlined text-[18px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Pelo menos um número
                  </span>
                </li>
                <li className="flex items-center gap-2.5 font-body-sm text-body-sm text-on-surface" id="req-special">
                  <span className="material-symbols-outlined text-[18px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Pelo menos um caractere especial (@, #, $, etc.)
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="confirmPassword">
                Confirmar nova senha
              </label>
              <div className="relative">
                <input className="w-full h-10 pl-3.5 pr-11 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="confirmPassword" name="confirmPassword" placeholder="Confirme sua nova senha" required type="password" defaultValue="DocVers@2025" />
                {' '}
                <button aria-label="Mostrar ou ocultar confirmação de senha" className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-on-surface transition-colors focus:outline-none" id="toggleConfirmPassword" type="button">
                  <span className="material-symbols-outlined text-[20px]" id="confirmPasswordIcon">
                    visibility
                  </span>
                </button>
              </div>
              <p className="hidden mt-1.5 font-body-sm text-body-sm text-error" id="matchError">
                As senhas não coincidem.
              </p>
            </div>
            <button className="w-full h-11 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-all active:scale-[0.99] shadow-sm" type="submit">
              Salvar nova senha
            </button>
          </fieldset>
</form>
          <div className="mt-6 text-center">
            <Link href="/entrar" className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              {' '}
              <span>
                Voltar para Entrar
              </span>
            </Link>
          </div>
        </div>
        <footer className="font-body-sm text-body-sm text-on-surface-variant">
          © 2025 DocVers. Todos os direitos reservados.
        </footer>
      </main>
      <aside className="hidden lg:flex lg:w-1/2 bg-surface-container-low border-l border-outline-variant/60 flex-col justify-between p-12 xl:p-16 relative overflow-hidden">
        <div className="max-w-lg mx-auto my-auto w-full flex flex-col items-center text-center">
          <div className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/80 p-6 shadow-sm mb-8">
            <img alt="" className="w-full h-72 object-cover rounded-lg" data-alt="A clean, flat vector-style institutional illustration for an educational document management SaaS platform. It depicts a central Matriz school building connected by crisp geometric lines to two smaller Polo campus buildings, surrounded by floating organized folders, versioned documents, and a subtle security shield. The color palette uses deep Indigo (#3F51B5), calm Teal (#006B5F), and crisp white surfaces against a soft light-mode slate-indigo background (#F2F3FF), evoking trust, auditability, and modern corporate clarity." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtoCcx-CoHfninHy0G623mehXUSX9VOBAi74N-_2ybO2byvXh_U5GQjs4F6rqnahdMArzaMAU7tTAS33ijY6q54Re7QW8YLdpvjzAFt4NpRTd4aSvtfSLxgTouu57Tqpr3f2jIqL-U-ULMqJrAlOnOfpnY7UfhV4zVhQOZdv03Sl1YzU5SaMMdFyyDKTkEV9gfJbjsMdMH6LzmWwLpwiK3PpJmFyZbMdTHqmq7" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md mb-4">
            <span className="material-symbols-outlined text-[16px]">
              verified_user
            </span>
            {' '}
            <span>
              Segurança e Auditabilidade
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-3">
            Gestão documental integrada entre Matriz e Polos
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Proteja os registros acadêmicos e administrativos da sua instituição com controle de versões, permissões granulares e trilhas de auditoria completas.
          </p>
        </div>
      </aside>
    </div>
  );
}
