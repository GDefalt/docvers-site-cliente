'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function handleSave(event) {
      event.preventDefault();
      const feedback = document.getElementById('save-feedback');
      feedback.classList.remove('hidden');
      feedback.classList.add('inline-flex');
      setTimeout(() => {
        feedback.classList.add('hidden');
        feedback.classList.remove('inline-flex');
      }, 3000);
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; font-size: 20px; line-height: 1; }`}</style>
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
            Conta
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Gerencie os dados da instituição, segurança, credenciais de API e faturamento.
          </p>
        </div>
        <div className="border-b border-outline-variant mb-6 overflow-x-auto">
          <nav aria-label="Abas da conta" className="flex gap-6 min-w-max">
            <button className="pb-3 border-b-2 border-primary-container text-primary font-label-lg text-label-lg font-semibold whitespace-nowrap cursor-pointer" data-href="/cliente/conta" type="button">
              Dados
            </button>
            {' '}
            <button className="pb-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg whitespace-nowrap transition-colors cursor-pointer" data-href="/cliente/conta-seguranca" type="button">
              Segurança
            </button>
            {' '}
            <button className="pb-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg whitespace-nowrap transition-colors cursor-pointer" data-href="/cliente/conta-credenciais" type="button">
              Credenciais de API
            </button>
            {' '}
            <button className="pb-3 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg whitespace-nowrap transition-colors cursor-pointer" data-href="/cliente/conta-plano" type="button">
              Plano e faturas
            </button>
          </nav>
        </div>
        <form className="flex flex-col gap-6" id="account-form" onSubmit={(e) => { w().handleSave(e); }}>
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="mb-5 pb-4 border-b border-outline-variant/60">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Dados da Instituição
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Informações cadastrais e endereço oficial da unidade matriz.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="nome-fantasia">
                  Nome Fantasia
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="nome-fantasia" type="text" defaultValue="Colégio Horizonte Educacional" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="razao-social">
                  Razão Social
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="razao-social" type="text" defaultValue="Instituto Educacional Horizonte Ltda" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cnpj">
                  CNPJ
                </label>
                <div className="relative">
                  <input className="w-full h-10 pl-3 pr-10 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface-variant font-body-md text-body-md cursor-not-allowed select-none" disabled id="cnpj" readOnly type="text" defaultValue="12.345.678/0001-90" />
                  {' '}
                  <span aria-hidden="true" className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                    lock
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5">
                  O CNPJ não pode ser alterado. Entre em contato com o suporte se precisar atualizar.
                </p>
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="tipo-unidade">
                  Tipo de Unidade
                </label>
                {' '}
                <select className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="tipo-unidade" defaultValue="Matriz">
                  <option value="Matriz">
                    Matriz
                  </option>
                  <option value="Polo">
                    Polo
                  </option>
                </select>
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="email-institucional">
                  E-mail institucional
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="email-institucional" type="email" defaultValue="secretaria@horizonte.edu.br" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="telefone-institucional">
                  Telefone
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="telefone-institucional" type="tel" defaultValue="(11) 3456-7890" />
              </div>
              <div className="md:col-span-12 pt-2">
                <h3 className="font-title-md text-title-md text-on-surface">
                  Endereço completo
                </h3>
              </div>
              <div className="md:col-span-3">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cep">
                  CEP
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="cep" type="text" defaultValue="01310-100" />
              </div>
              <div className="md:col-span-7">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="logradouro">
                  Logradouro
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="logradouro" type="text" defaultValue="Av. Paulista" />
              </div>
              <div className="md:col-span-2">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="numero">
                  Número
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="numero" type="text" defaultValue="1500" />
              </div>
              <div className="md:col-span-4">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="complemento">
                  Complemento
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="complemento" type="text" defaultValue="Bloco A, Conj. 402" />
              </div>
              <div className="md:col-span-4">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="bairro">
                  Bairro
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="bairro" type="text" defaultValue="Bela Vista" />
              </div>
              <div className="md:col-span-4">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="cidade-uf">
                  Cidade/UF
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="cidade-uf" type="text" defaultValue="São Paulo/SP" />
              </div>
            </div>
          </section>
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="mb-5 pb-4 border-b border-outline-variant/60">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Responsável Institucional
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Contato principal responsável pela administração da conta no DocVers.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="resp-nome">
                  Nome completo
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="resp-nome" type="text" defaultValue="Ana Paula Mendes" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="resp-cargo">
                  Cargo
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="resp-cargo" type="text" defaultValue="Administradora" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="resp-email">
                  E-mail
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="resp-email" type="email" defaultValue="ana.mendes@horizonte.edu.br" />
              </div>
              <div className="md:col-span-6">
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="resp-telefone">
                  Telefone
                </label>
                {' '}
                <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-colors" id="resp-telefone" type="tel" defaultValue="(11) 98765-4321" />
              </div>
            </div>
          </section>
          <div className="flex items-center justify-end gap-3 pt-1">
            <span className="hidden items-center gap-1.5 font-body-sm text-body-sm text-secondary font-medium" id="save-feedback">
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                check_circle
              </span>
              {' '}
              Alterações salvas com sucesso.
            </span>
            {' '}
            <button className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed active:scale-[0.98] transition-all shadow-sm" type="submit">
              Salvar alterações
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
