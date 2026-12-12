'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function setBilling(mode) {
      const btnMensal = document.getElementById('btn-mensal');
      const btnAnual = document.getElementById('btn-anual');
      const priceEls = document.querySelectorAll('[data-price-mensal]');
      const notes = document.querySelectorAll('[data-billing-note]');

      if (mode === 'anual') {
        btnAnual.classList.add('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnAnual.classList.remove('text-on-surface-variant');
        btnMensal.classList.remove('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnMensal.classList.add('text-on-surface-variant');
        priceEls.forEach(el => el.textContent = el.getAttribute('data-price-anual'));
        notes.forEach(el => el.classList.remove('hidden'));
      } else {
        btnMensal.classList.add('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnMensal.classList.remove('text-on-surface-variant');
        btnAnual.classList.remove('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnAnual.classList.add('text-on-surface-variant');
        priceEls.forEach(el => el.textContent = el.getAttribute('data-price-mensal'));
        notes.forEach(el => el.classList.add('hidden'));
      }
    }

    function toggleFaq(button) {
      const content = button.nextElementSibling;
      const icon = button.querySelector('.material-symbols-outlined');
      const isHidden = content.classList.contains('hidden');

      if (isHidden) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
      } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; }`}</style>
      <main>
        <section className="pt-14 pb-12 px-6 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            {' '}
            <span>
              Planos e Preços
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface max-w-3xl mx-auto mb-4">
            Planos flexíveis para cada tamanho de rede de ensino
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-9">
            Escolha a cobrança mensal ou anual e escale sua gestão documental conforme sua instituição cresce.
          </p>
          <div className="inline-flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant">
            <button className="px-5 py-2 rounded-lg font-label-lg text-label-lg transition-all duration-150 bg-surface-container-lowest text-on-surface shadow-sm" id="btn-mensal" onClick={(e) => { w().setBilling('mensal'); }} type="button">
              Mensal
            </button>
            {' '}
            <button className="px-5 py-2 rounded-lg font-label-lg text-label-lg transition-all duration-150 text-on-surface-variant hover:text-on-surface flex items-center gap-2" id="btn-anual" onClick={(e) => { w().setBilling('anual'); }} type="button">
              <span>
                Anual
              </span>
              {' '}
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                Economize 20%
              </span>
            </button>
          </div>
        </section>
        <section className="pb-20 px-6 max-w-7xl mx-auto" id="planos">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="mb-6">
                  <h2 className="font-title-lg text-title-lg text-on-surface mb-1">
                    Essencial
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Ideal para escolas independentes.
                  </p>
                </div>
                <div className="mb-6 pb-6 border-b border-outline-variant">
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-lg text-headline-lg text-on-surface" data-price-anual="R$ 159" data-price-mensal="R$ 199">
                      R$ 199
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <p className="font-label-md text-label-md text-secondary mt-1 hidden" data-billing-note="">
                    Cobrado anualmente (R$ 1.908/ano)
                  </p>
                </div>
                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      hard_drive
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        50 GB
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        de armazenamento seguro
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      account_balance
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        1 Matriz
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Sem Polos adicionais
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-outline shrink-0 mt-0.5">
                      remove_circle_outline
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface-variant block">
                        API REST não incluída
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      support_agent
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        Suporte comercial
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Chamados em horário comercial
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <Link href="/contratar" className="w-full inline-flex justify-center items-center px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors duration-150 active:scale-[0.98]" >
                  Contratar
                </Link>
                <div className="text-center">
                  <Link href="/estados/planos--detalhes" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest border-2 border-primary-container rounded-xl p-6 flex flex-col justify-between shadow-md relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="px-3.5 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm shadow-sm">
                  Mais popular
                </span>
              </div>
              <div>
                <div className="mb-6 pt-1">
                  <h2 className="font-title-lg text-title-lg text-on-surface mb-1">
                    Profissional
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Ideal para instituições com múltiplos campi.
                  </p>
                </div>
                <div className="mb-6 pb-6 border-b border-outline-variant">
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-lg text-headline-lg text-primary" data-price-anual="R$ 359" data-price-mensal="R$ 449">
                      R$ 449
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <p className="font-label-md text-label-md text-secondary mt-1 hidden" data-billing-note="">
                    Cobrado anualmente (R$ 4.308/ano)
                  </p>
                </div>
                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      hard_drive
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        250 GB
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        de armazenamento em nuvem
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      hub
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        1 Matriz + até 10 Polos
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Gestão centralizada multi-campus
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      api
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        API REST completa
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Acesso com client_id + client_secret
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      bolt
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        Suporte Prioritário
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Atendimento com SLA de 4h
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <Link href="/contratar" className="w-full inline-flex justify-center items-center px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-fixed" >
                  Contratar
                </Link>
                <div className="text-center">
                  <Link href="/estados/planos--detalhes" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="mb-6">
                  <h2 className="font-title-lg text-title-lg text-on-surface mb-1">
                    Rede
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Para grandes redes e grupos educacionais.
                  </p>
                </div>
                <div className="mb-6 pb-6 border-b border-outline-variant">
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-lg text-headline-lg text-on-surface" data-price-anual="R$ 719" data-price-mensal="R$ 899">
                      R$ 899
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <p className="font-label-md text-label-md text-secondary mt-1 hidden" data-billing-note="">
                    Cobrado anualmente (R$ 8.628/ano)
                  </p>
                </div>
                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      storage
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        1 TB dedicado
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        alta disponibilidade e backup
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      domain
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        Polos ilimitados
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        todos vinculados à Matriz
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      webhook
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        API + Webhooks
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        eventos e sincronização em tempo real
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                      verified_user
                    </span>
                    <div>
                      <span className="font-label-lg text-label-lg text-on-surface block">
                        Suporte Dedicado 24/7
                      </span>
                      {' '}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        + gerente de conta exclusivo
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <Link href="/contratar" className="w-full inline-flex justify-center items-center px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors duration-150 active:scale-[0.98]" >
                  Contratar
                </Link>
                <div className="text-center">
                  <Link href="/estados/planos--detalhes" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 px-6 max-w-7xl mx-auto" id="comparativo">
          <div className="text-center mb-10">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
              Comparativo completo de recursos
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Analise detalhadamente o que cada plano oferece para sua secretaria e equipe de TI.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface w-2/5">
                      Recursos
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface text-center w-1/5">
                      Essencial
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-primary text-center w-1/5">
                      Profissional
                    </th>
                    <th className="py-4 px-6 font-title-md text-title-md text-on-surface text-center w-1/5">
                      Rede
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Armazenamento e Documentos
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Espaço em disco
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      50 GB
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      250 GB
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      1 TB dedicado
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Versionamento automático
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Tags personalizadas
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Estrutura Matriz e Polos
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Quantidade de Polos
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      1 Matriz
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      1 Matriz + 10 Polos
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Ilimitados
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Compartilhamento entre unidades
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Controle de permissões
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Básico
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      Granular por Polo
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Avançado + Perfis
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Integrações e Segurança
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      API REST
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Webhooks
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-outline">
                        remove
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Logs de auditoria
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      30 dias
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      1 ano
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Ilimitado
                    </td>
                  </tr>
                  <tr className="bg-surface-container/40">
                    <td className="py-3 px-6 font-label-lg text-label-lg text-primary" colSpan={4}>
                      Suporte
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Central de chamados
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        check_circle
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-center">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        check_circle
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface">
                      Tempo de resposta SLA
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      Horário comercial
                    </td>
                    <td className="py-3.5 px-6 font-label-lg text-label-lg text-on-surface text-center">
                      Até 4h
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-center">
                      24/7 + Gerente
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="py-16 px-6 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
              Dúvidas sobre cobrança e contratação
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Respostas rápidas sobre faturamento institucional e flexibilidade de planos.
            </p>
          </div>
          <div className="space-y-3" id="faq-accordion">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Como funciona o desconto do plano anual?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Ao optar pela cobrança anual, sua instituição garante 20% de desconto sobre o valor mensal em qualquer plano. O pagamento é realizado em uma única fatura anual com emissão imediata de Nota Fiscal.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Posso fazer upgrade ou adicionar mais Polos depois?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Sim. Você pode migrar do plano Essencial para o Profissional ou Rede a qualquer momento pelo painel administrativo da Matriz. O valor é ajustado proporcionalmente ao período restante da sua assinatura.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  Quais são as formas de pagamento aceitas para instituições (CNPJ)?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Aceitamos boleto bancário corporativo, PIX e cartão de crédito empresarial. Para contratos anuais do plano Rede, também oferecemos faturamento via empenho ou transferência programada mediante análise cadastral.
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
              <button className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-surface-container-low/50 transition-colors" onClick={(e) => { w().toggleFaq(e.currentTarget); }} type="button">
                <span className="font-title-md text-title-md text-on-surface">
                  O que acontece se o contrato expirar ou houver atraso?
                </span>
                {' '}
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-200">
                  expand_more
                </span>
              </button>
              <div className="px-6 pb-4 hidden font-body-md text-body-md text-on-surface-variant">
                Seus documentos permanecem seguros. Após o vencimento, há um período de carência de 15 dias para regularização sem interrupção de leitura. Caso não seja renovado, a conta entra em modo somente leitura por 60 dias para exportação dos arquivos.
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
