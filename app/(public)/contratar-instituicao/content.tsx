'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import ResumoPedido from '@/components/ResumoPedido';
import { contratacaoStore } from '@/lib/contratacaoStore';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const CAMPO =
  'w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors';

// name do input -> caminho no estado salvo, para repreencher ao voltar da revisão
const CAMPOS: Record<string, (d: NonNullable<typeof contratacaoStore.dados>) => string> = {
  institution_name: (d) => d.instituicao.nomeFantasia,
  legal_name: (d) => d.instituicao.razaoSocial,
  cnpj: (d) => d.instituicao.cnpj,
  email: (d) => d.instituicao.emailInstitucional,
  phone: (d) => d.instituicao.telefone,
  responsible_name: (d) => d.usuario.nome,
  user_email: (d) => d.usuario.email,
  cep: (d) => d.endereco.cep,
  street: (d) => d.endereco.logradouro,
  number: (d) => d.endereco.numero,
  complement: (d) => d.endereco.complemento,
  neighborhood: (d) => d.endereco.bairro,
  city: (d) => d.endereco.cidade,
  uf: (d) => d.endereco.uf,
};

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
  const router = useRouter();
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!contratacaoStore.plano) {
      router.replace('/contratar');
      return;
    }
    const salvo = contratacaoStore.dados;
    if (!salvo) return;
    const form = document.getElementById('institution-form') as HTMLFormElement;
    for (const [nome, ler] of Object.entries(CAMPOS)) (form.elements.namedItem(nome) as HTMLInputElement).value = ler(salvo);
  }, [router]);

  function continuar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (nome: string) => String(f.get(nome) ?? '').trim();
    const senha = String(f.get('password'));
    // mesmas regras do back-end, para avisar antes do envio
    if (v('cnpj').replace(/\D/g, '').length !== 14) return setErro('O CNPJ deve ter 14 dígitos.');
    if (senha.length < 8 || senha.length > 72 || !/\p{L}/u.test(senha) || !/\d/.test(senha)) return setErro('A senha deve ter de 8 a 72 caracteres, com letras e números.');
    if (senha !== f.get('confirm_password')) return setErro('As senhas não conferem.');

    contratacaoStore.dados = {
      instituicao: { cnpj: v('cnpj'), razaoSocial: v('legal_name'), nomeFantasia: v('institution_name'), emailInstitucional: v('email'), telefone: v('phone') },
      endereco: { cep: v('cep'), logradouro: v('street'), numero: v('number'), complemento: v('complement'), bairro: v('neighborhood'), cidade: v('city'), uf: v('uf').toUpperCase() },
      usuario: { nome: v('responsible_name'), email: v('user_email'), telefone: v('phone'), senha },
    };
    router.push('/contratar-pagamento');
  }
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
                Informe os dados da sua instituição de ensino para configurar o ambiente Matriz.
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
                    Revisão
                  </p>
                </div>
              </li>
            </ol>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <form className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm space-y-8" id="institution-form" onSubmit={continuar}>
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
                      Nome fantasia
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
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="legal-name">
                      Razão social <span className="text-error">*</span>
                    </label>
                    <input className={CAMPO} id="legal-name" name="legal_name" placeholder="Ex: Instituto Educacional Horizonte Ltda" required type="text" />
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
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="user-email">
                      E-mail do responsável (usado para entrar) <span className="text-error">*</span>
                    </label>
                    <input autoComplete="email" className={CAMPO} id="user-email" name="user_email" placeholder="nome@instituicao.edu.br" required type="email" />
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
                  <div className="sm:col-span-2">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="city">
                      Cidade <span className="text-error">*</span>
                    </label>
                    <input className={CAMPO} id="city" name="city" placeholder="São Paulo" required type="text" />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="uf">
                      UF <span className="text-error">*</span>
                    </label>
                    <input className={`${CAMPO} uppercase`} id="uf" maxLength={2} name="uf" pattern="[A-Za-z]{2}" placeholder="SP" required type="text" />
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
                {erro && <Aviso tom="erro">{erro}</Aviso>}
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
                    Continuar para Revisão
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
              <ResumoPedido />
            </aside>
        </div>
      </main>
    </>
  );
}
