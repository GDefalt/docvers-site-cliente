'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const btnCloseDrawer = document.getElementById('btn-close-drawer');
    const btnOpenProfissional = document.getElementById('btn-open-profissional');
    const btnMensal = document.getElementById('btn-mensal');
    const btnAnual = document.getElementById('btn-anual');
    const drawerPrice = document.getElementById('drawer-price');
    const drawerBillingNote = document.getElementById('drawer-billing-note');

    function closeDrawer() {
      drawerBackdrop.classList.add('hidden');
    }

    function openDrawer() {
      drawerBackdrop.classList.remove('hidden');
    }

    btnCloseDrawer.addEventListener('click', closeDrawer);
    btnOpenProfissional.addEventListener('click', openDrawer);

    drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === drawerBackdrop) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawerBackdrop.classList.contains('hidden')) {
        closeDrawer();
      }
    });

    function setBilling(mode) {
      const isAnual = mode === 'anual';
      if (isAnual) {
        btnAnual.classList.add('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnAnual.classList.remove('text-on-surface-variant');
        btnMensal.classList.remove('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnMensal.classList.add('text-on-surface-variant');
      } else {
        btnMensal.classList.add('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnMensal.classList.remove('text-on-surface-variant');
        btnAnual.classList.remove('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');
        btnAnual.classList.add('text-on-surface-variant');
      }

      document.querySelectorAll('[data-price-mensal]').forEach((el) => {
        el.textContent = isAnual ? el.dataset.priceAnual : el.dataset.priceMensal;
      });

      drawerBillingNote.textContent = isAnual ? '(cobrança anual)' : '(cobrança mensal)';
    }

    btnMensal.addEventListener('click', () => setBilling('mensal'));
    btnAnual.addEventListener('click', () => setBilling('anual'));`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            {' '}
            Planos &amp; Preços
          </span>
          <h1 className="text-headline-lg font-headline-lg text-on-surface mb-4">
            Gestão documental segura para sua instituição de ensino
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant mb-8">
            Centralize arquivos oficiais na Matriz e distribua com controle de versão e auditoria para todos os seus Polos.
          </p>
          <div className="inline-flex items-center p-1 rounded-xl bg-surface-container border border-outline-variant">
            <button className="px-5 py-2 rounded-lg text-label-lg font-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-all duration-150" id="btn-mensal" type="button">
              Mensal
            </button>
            {' '}
            <button className="px-5 py-2 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-150 flex items-center gap-2" id="btn-anual" type="button">
              Anual
              {' '}
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-label-sm">
                -20%
              </span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  Essencial
                </h2>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Para escolas independentes que buscam organizar documentos e históricos com segurança.
              </p>
              <div className="mb-6 pb-6 border-b border-outline-variant">
                <div className="flex items-baseline gap-1">
                  <span className="text-headline-lg font-headline-lg text-on-surface" data-price-anual="R$ 159" data-price-mensal="R$ 199">
                    R$ 199
                  </span>
                  {' '}
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    /mês
                  </span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    50 GB de armazenamento
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    1 Matriz + até 2 Polos
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Versionamento básico (30 dias)
                  </span>
                </li>
              </ul>
            </div>
            <button className="w-full py-2.5 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-label-lg font-label-lg hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/estados/planos--detalhes" type="button">
              Ver detalhes
            </button>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border-2 border-primary p-6 flex flex-col justify-between shadow-md relative">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  Profissional
                </h2>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm">
                  Mais popular
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Ideal para instituições com múltiplos campi e redes regionais em expansão.
              </p>
              <div className="mb-6 pb-6 border-b border-outline-variant">
                <div className="flex items-baseline gap-1">
                  <span className="text-headline-lg font-headline-lg text-on-surface" data-price-anual="R$ 359" data-price-mensal="R$ 449">
                    R$ 449
                  </span>
                  {' '}
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    /mês
                  </span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    250 GB de armazenamento
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    1 Matriz + até 10 Polos
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Usuários ilimitados por unidade
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    API REST e SLA de 4 horas
                  </span>
                </li>
              </ul>
            </div>
            <button className="w-full py-2.5 px-4 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg hover:bg-primary-container transition-colors cursor-pointer" data-href="/estados/planos--detalhes" id="btn-open-profissional" type="button">
              Ver detalhes
            </button>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  Rede
                </h2>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Para grandes grupos educacionais com alta demanda de compliance e integrações.
              </p>
              <div className="mb-6 pb-6 border-b border-outline-variant">
                <div className="flex items-baseline gap-1">
                  <span className="text-headline-lg font-headline-lg text-on-surface" data-price-anual="R$ 719" data-price-mensal="R$ 899">
                    R$ 899
                  </span>
                  {' '}
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    /mês
                  </span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    1 TB de armazenamento
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    Polos ilimitados
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                    check_circle
                  </span>
                  {' '}
                  <span>
                    SSO SAML e gerente dedicado
                  </span>
                </li>
              </ul>
            </div>
            <button className="w-full py-2.5 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-label-lg font-label-lg hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/estados/planos--detalhes" type="button">
              Ver detalhes
            </button>
          </div>
        </div>
      </main>
      <div aria-labelledby="drawer-title" aria-modal="true" className="fixed inset-0 z-40 bg-on-background/40 backdrop-blur-[1px] transition-opacity duration-200 flex justify-end" id="drawer-backdrop" role="dialog">
        <aside className="w-full max-w-[480px] h-full bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col justify-between overflow-hidden" id="drawer-panel">
          <div className="px-6 py-5 border-b border-outline-variant flex items-start justify-between gap-4 shrink-0 bg-surface-container-lowest">
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm mb-2">
                Mais popular
              </span>
              <h2 className="text-headline-md font-headline-md text-on-surface" id="drawer-title">
                Plano Profissional
              </h2>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-headline-sm font-headline-sm text-primary" data-price-anual="R$ 359/mês" data-price-mensal="R$ 449/mês" id="drawer-price">
                  R$ 449/mês
                </span>
                {' '}
                <span className="text-body-sm font-body-sm text-on-surface-variant" id="drawer-billing-note">
                  (cobrança mensal)
                </span>
              </div>
            </div>
            <button aria-label="Fechar painel" className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/planos" id="btn-close-drawer" type="button">
              <span className="material-symbols-outlined text-[22px]">
                close
              </span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            <section>
              <h3 className="text-label-lg font-label-lg text-on-surface mb-2.5">
                Para quem é indicado
              </h3>
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Ideal para instituições de ensino com múltiplos campi ou redes regionais que precisam centralizar documentos na
                  {' '}
                  <strong className="text-on-surface font-semibold">
                    Matriz
                  </strong>
                  {' '}
                  e distribuir para até
                  {' '}
                  <strong className="text-on-surface font-semibold">
                    10 Polos
                  </strong>
                  {' '}
                  com segurança, rastreabilidade e controle de acesso.
                </p>
              </div>
            </section>
            <section>
              <h3 className="text-label-lg font-label-lg text-on-surface mb-3">
                Limites de utilização
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    cloud_done
                  </span>
                  <div>
                    <p className="text-title-md font-title-md text-on-surface">
                      250 GB
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      de armazenamento
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    account_tree
                  </span>
                  <div>
                    <p className="text-title-md font-title-md text-on-surface">
                      1 Matriz + 10 Polos
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      unidades conectadas
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    group
                  </span>
                  <div>
                    <p className="text-title-md font-title-md text-on-surface">
                      Ilimitados
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      usuários por unidade
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    history
                  </span>
                  <div>
                    <p className="text-title-md font-title-md text-on-surface">
                      Ilimitado
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      histórico de versões
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="space-y-5">
              <h3 className="text-label-lg font-label-lg text-on-surface">
                Lista completa de recursos por categoria
              </h3>
              <div>
                <h4 className="text-label-md font-label-md text-primary uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    description
                  </span>
                  {' '}
                  Gestão Documental
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Armazenamento centralizado
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Versionamento automático com rollback
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Tags e busca avançada
                    </span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-outline-variant"></div>
              <div>
                <h4 className="text-label-md font-label-md text-primary uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    hub
                  </span>
                  {' '}
                  Hierarquia Matriz e Polos
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Painel unificado na Matriz
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Isolamento de dados por Polo
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Compartilhamento em lote
                    </span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-outline-variant"></div>
              <div>
                <h4 className="text-label-md font-label-md text-primary uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    api
                  </span>
                  {' '}
                  API e Suporte
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      API REST com client_id e client_secret
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      Chamados com chat em tempo real
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-md font-body-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                      check
                    </span>
                    {' '}
                    <span>
                      SLA de resposta em até 4 horas
                    </span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
          <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-lowest shrink-0 space-y-3">
            <button className="w-full py-3 px-4 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg hover:bg-primary-container transition-all duration-150 active:scale-[0.99] shadow-sm cursor-pointer" data-href="/contratar" type="button">
              Contratar Plano Profissional
            </button>
            <div className="text-center">
              <Link href="/contato" className="inline-flex items-center gap-1.5 text-label-lg font-label-lg text-primary hover:underline" >
                <span className="material-symbols-outlined text-[18px]">
                  support_agent
                </span>
                {' '}
                Falar com consultor
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
