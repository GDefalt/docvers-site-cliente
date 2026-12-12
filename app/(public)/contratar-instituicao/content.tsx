'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    // CNPJ Mask: 00.000.000/0000-00
    const cnpjInput = document.getElementById('cnpj');
    cnpjInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\\D/g, '').slice(0, 14);
      v = v.replace(/^(\\d{2})(\\d)/, '$1.$2');
      v = v.replace(/^(\\d{2})\\.(\\d{3})(\\d)/, '$1.$2.$3');
      v = v.replace(/\\.(\\d{3})(\\d)/, '.$1/$2');
      v = v.replace(/(\\d{4})(\\d)/, '$1-$2');
      e.target.value = v;
    });

    // Phone Mask: (00) 00000-0000
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\\D/g, '').slice(0, 11);
      v = v.replace(/^(\\d{2})(\\d)/g, '($1) $2');
      v = v.replace(/(\\d)(\\d{4})$/, '$1-$2');
      e.target.value = v;
    });

    // CEP Mask: 00000-000
    const cepInput = document.getElementById('cep');
    cepInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\\D/g, '').slice(0, 8);
      v = v.replace(/^(\\d{5})(\\d)/, '$1-$2');
      e.target.value = v;
    });

    // Simulated CEP Lookup
    document.getElementById('search-cep-btn').addEventListener('click', () => {
      const cep = cepInput.value.replace(/\\D/g, '');
      if (cep.length === 8) {
        document.getElementById('street').value = 'Av. Paulista';
        document.getElementById('neighborhood').value = 'Bela Vista';
        document.getElementById('city-state').value = 'São Paulo / SP';
        document.getElementById('number').focus();
      } else {
        cepInput.focus();
      }
    });

    // Unit Type Radio Card Styling
    const unitRadios = document.querySelectorAll('input[name="unit_type"]');
    unitRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        document.querySelectorAll('.unit-card').forEach(card => {
          card.classList.remove('border-primary', 'bg-primary-fixed/40');
          card.classList.add('border-outline-variant', 'bg-surface-container-lowest');
        });
        const selectedCard = radio.closest('.unit-card');
        selectedCard.classList.remove('border-outline-variant', 'bg-surface-container-lowest');
        selectedCard.classList.add('border-primary', 'bg-primary-fixed/40');
      });
    });

    // Password Visibility Toggle
    function togglePassword(inputId, btn) {
      const input = document.getElementById(inputId);
      const icon = btn.querySelector('.material-symbols-outlined');
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
      } else {
        input.type = 'password';
        icon.textContent = 'visibility';
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; vertical-align: middle; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {' '}
                Contratação Institucional
              </span>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-md md:text-headline-md text-on-surface">
                Cadastro da Instituição
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Informe os dados da sua instituição de ensino para configurar o ambiente Matriz ou Polo.
              </p>
            </div>
          </div>
          <nav aria-label="Progresso da contratação" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 shadow-sm">
            <ol className="flex items-center justify-between w-full max-w-3xl mx-auto">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="hidden sm:block">
                  <p className="font-label-sm text-label-sm text-secondary">
                    Etapa 1
                  </p>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Plano
                  </p>
                </div>
              </li>
              <li className="flex-1 h-0.5 bg-secondary mx-3 sm:mx-4 rounded-full"></li>
              <li aria-current="step" className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg ring-4 ring-primary-fixed shrink-0">
                  2
                </span>
                <div>
                  <p className="font-label-sm text-label-sm text-primary">
                    Etapa 2
                  </p>
                  <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                    Instituição
                  </p>
                </div>
              </li>
              <li className="flex-1 h-0.5 bg-outline-variant mx-3 sm:mx-4 rounded-full"></li>
              <li className="flex items-center gap-3 opacity-60">
                <span className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-lg text-label-lg shrink-0">
                  3
                </span>
                <div className="hidden sm:block">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Etapa 3
                  </p>
                  <p className="font-label-lg text-label-lg text-on-surface-variant">
                    Pagamento
                  </p>
                </div>
              </li>
            </ol>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <form className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm space-y-8" data-next="/contratar-pagamento" id="institution-form" onSubmit={(e) => { e.preventDefault(); alert('Dados validados! Avançando para a Etapa 3: Pagamento.'); }}>
              <section className="space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    account_balance
                  </span>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Dados da Instituição
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="institution-name">
                      Nome da instituição
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="institution-name" name="institution_name" placeholder="Ex: Colégio Horizonte Educacional" required type="text" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj">
                      CNPJ
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="cnpj" maxLength={18} name="cnpj" placeholder="00.000.000/0000-00" required type="text" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                      Tipo de unidade
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="unit-card relative flex items-center gap-2.5 p-2.5 rounded-lg border border-primary bg-primary-fixed/40 cursor-pointer transition-all">
                        <input defaultChecked className="w-4 h-4 text-primary border-outline focus:ring-primary" name="unit_type" type="radio" value="matriz" />
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-primary text-[18px]">
                            domain
                          </span>
                          {' '}
                          <span className="font-label-lg text-label-lg text-on-surface">
                            Matriz
                          </span>
                        </div>
                      </label>
                      {' '}
                      <label className="unit-card relative flex items-center gap-2.5 p-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer transition-all">
                        <input className="w-4 h-4 text-primary border-outline focus:ring-primary" name="unit_type" type="radio" value="polo" />
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                            hub
                          </span>
                          {' '}
                          <span className="font-label-lg text-label-lg text-on-surface">
                            Polo
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </section>
              <section className="space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    badge
                  </span>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Responsável Institucional
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="responsible-name">
                      Nome do responsável
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="responsible-name" name="responsible_name" placeholder="Nome completo do diretor ou coordenador" required type="text" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="email">
                      E-mail institucional
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="email" name="email" placeholder="secretaria@instituicao.edu.br" required type="email" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="phone">
                      Telefone
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="phone" maxLength={15} name="phone" placeholder="(11) 99999-9999" required type="tel" />
                  </div>
                </div>
              </section>
              <section className="space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    location_on
                  </span>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Endereço Completo
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cep">
                      CEP
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="cep" maxLength={9} name="cep" placeholder="00000-000" required type="text" />
                      {' '}
                      <button className="h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant text-primary hover:bg-primary-fixed transition-colors flex items-center justify-center shrink-0" id="search-cep-btn" title="Buscar CEP" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          search
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="street">
                      Logradouro
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="street" name="street" placeholder="Rua, Avenida, Praça..." required type="text" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="number">
                      Número
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="number" name="number" placeholder="Ex: 1250" required type="text" />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="complement">
                      Complemento
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="complement" name="complement" placeholder="Bloco, Sala, Andar (opcional)" type="text" />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="neighborhood">
                      Bairro
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="neighborhood" name="neighborhood" placeholder="Bairro" required type="text" />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="city-state">
                      Cidade / UF
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    {' '}
                    <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="city-state" name="city_state" placeholder="Ex: São Paulo / SP" required type="text" />
                  </div>
                </div>
              </section>
              <section className="space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    lock
                  </span>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Segurança de Acesso
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="password">
                      Senha
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    <div className="relative">
                      <input className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="password" minLength={8} name="password" placeholder="Mínimo de 8 caracteres" required type="password" />
                      {' '}
                      <button className="absolute right-2.5 top-2 text-on-surface-variant hover:text-on-surface" onClick={(e) => { w().togglePassword('password', e.currentTarget); }} type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="confirm-password">
                      Confirmar senha
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </label>
                    <div className="relative">
                      <input className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="confirm-password" minLength={8} name="confirm_password" placeholder="Repita a senha" required type="password" />
                      {' '}
                      <button className="absolute right-2.5 top-2 text-on-surface-variant hover:text-on-surface" onClick={(e) => { w().togglePassword('confirm-password', e.currentTarget); }} type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
              <div className="pt-4 border-t border-outline-variant space-y-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input className="mt-0.5 w-4 h-4 rounded border-outline text-primary focus:ring-primary" required type="checkbox" />
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Li e concordo com os
                    {' '}
                    <Link href="/legal#termos" className="text-primary font-medium hover:underline" >
                      Termos de Uso
                    </Link>
                    {' '}
                    e a
                    {' '}
                    <Link href="/legal#privacidade" className="text-primary font-medium hover:underline" >
                      Política de Privacidade
                    </Link>
                    {' '}
                    da DocVers, autorizando o tratamento dos dados institucionais conforme a LGPD.
                  </span>
                </label>
                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/contratar" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_back
                    </span>
                    {' '}
                    Voltar
                  </button>
                  {' '}
                  <button className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary-container transition-all active:scale-95" type="submit">
                    Continuar para Pagamento
                    {' '}
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <h2 className="font-title-md text-title-md text-on-surface">
                  Resumo do pedido
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  20% OFF
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      Plano Rede Educacional
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      1 Matriz + até 5 Polos
                    </p>
                  </div>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    R$ 1.188,00
                  </span>
                </div>
                <div className="flex justify-between items-center text-body-sm font-body-sm">
                  <span className="text-on-surface-variant">
                    Periodicidade
                  </span>
                  {' '}
                  <span className="font-medium text-on-surface">
                    Anual
                  </span>
                </div>
                <div className="flex justify-between items-center text-body-sm font-body-sm">
                  <span className="text-on-surface-variant">
                    Armazenamento
                  </span>
                  {' '}
                  <span className="font-medium text-on-surface">
                    500 GB
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-outline-variant space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="font-title-md text-title-md text-on-surface">
                    Total
                  </span>
                  <div className="text-right">
                    <span className="font-headline-md text-headline-md text-primary">
                      R$ 1.188,00
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      equivalente a R$ 99,00/mês
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3.5 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                  verified_user
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ambiente criptografado com trilha de auditoria e versionamento automático para sua instituição.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
