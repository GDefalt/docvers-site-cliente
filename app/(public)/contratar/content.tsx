'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const PLANS = {
      essencial: { name: 'Essencial', monthly: 199 },
      profissional: { name: 'Profissional', monthly: 449 },
      rede: { name: 'Rede', monthly: 899 }
    };
    const POLO_UNIT_MONTHLY = 49;

    let state = {
      plan: 'profissional',
      billing: 'mensal', // 'mensal' | 'anual'
      polos: 0
    };

    function formatBRL(value) {
      return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function setBilling(billing) {
      state.billing = billing;
      const btnMensal = document.getElementById('btn-mensal');
      const btnAnual = document.getElementById('btn-anual');

      if (billing === 'mensal') {
        btnMensal.className = 'px-4 py-2 rounded-lg text-label-lg font-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-all duration-150';
        btnAnual.className = 'px-4 py-2 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-150 flex items-center gap-2';
      } else {
        btnAnual.className = 'px-4 py-2 rounded-lg text-label-lg font-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-all duration-150 flex items-center gap-2';
        btnMensal.className = 'px-4 py-2 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-150';
      }

      render();
    }

    function selectPlan(planKey) {
      state.plan = planKey;
      Object.keys(PLANS).forEach(key => {
        const card = document.getElementById(\`card-\${key}\`);
        const radio = card.querySelector('.plan-radio');
        const dot = card.querySelector('.plan-radio-dot');
        const cta = card.querySelector('.plan-cta');
        const title = card.querySelector('h2');

        if (key === planKey) {
          card.classList.remove('border', 'border-outline-variant');
          card.classList.add('border-2', 'border-primary-container', 'shadow-md');
          radio.classList.remove('border', 'border-outline');
          radio.classList.add('border-2', 'border-primary-container');
          dot.classList.remove('hidden');
          cta.textContent = 'Plano selecionado';
          cta.classList.add('font-semibold');
          title.classList.remove('text-on-surface');
          title.classList.add('text-primary');
        } else {
          card.classList.remove('border-2', 'border-primary-container', 'shadow-md');
          card.classList.add('border', 'border-outline-variant');
          radio.classList.remove('border-2', 'border-primary-container');
          radio.classList.add('border', 'border-outline');
          dot.classList.add('hidden');
          cta.textContent = 'Selecionar plano';
          cta.classList.remove('font-semibold');
          title.classList.remove('text-primary');
          title.classList.add('text-on-surface');
        }
      });

      render();
    }

    function updatePolos(delta) {
      const next = state.polos + delta;
      if (next < 0) return;
      state.polos = next;
      render();
    }

    function render() {
      const discount = state.billing === 'anual' ? 0.8 : 1;

      // Update plan card prices
      Object.keys(PLANS).forEach(key => {
        const priceEl = document.getElementById(\`price-\${key}\`);
        const noteEl = document.getElementById(\`anual-note-\${key}\`);
        const price = Math.round(PLANS[key].monthly * discount);
        priceEl.textContent = \`R$ \${price}\`;
        if (state.billing === 'anual') {
          noteEl.classList.remove('hidden');
        } else {
          noteEl.classList.add('hidden');
        }
      });

      // Update polo unit price label
      const poloUnit = Math.round(POLO_UNIT_MONTHLY * discount);
      document.getElementById('polo-unit-price').textContent = \`\${formatBRL(poloUnit)} / mês por polo adicional\`;

      // Update polo counter
      document.getElementById('polo-count').textContent = state.polos;
      document.getElementById('btn-polo-minus').disabled = state.polos === 0;

      // Update summary
      const planMonthly = Math.round(PLANS[state.plan].monthly * discount);
      const polosMonthly = state.polos * poloUnit;
      const totalMonthly = planMonthly + polosMonthly;

      document.getElementById('summary-plan-name').textContent = PLANS[state.plan].name;
      document.getElementById('summary-billing').textContent = state.billing === 'mensal' ? 'Mensal' : 'Anual (20% off)';
      document.getElementById('summary-polos').textContent = \`\${state.polos}x (\${formatBRL(polosMonthly)})\`;
      document.getElementById('summary-subtotal').textContent = formatBRL(totalMonthly);
      document.getElementById('summary-total').textContent = formatBRL(totalMonthly);
      document.getElementById('summary-period-label').textContent = state.billing === 'mensal' ? 'por mês' : 'por mês (cobrança anual)';
    }

    // Initial render
    render();
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
        <div className="mb-8 md:mb-10">
          <div className="max-w-3xl mx-auto">
            <nav aria-label="Progresso da contratação">
              <ol className="grid grid-cols-4 gap-2 sm:gap-4 items-center">
                <li className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-label-md font-label-md font-semibold shrink-0 ring-4 ring-primary-fixed">
                    1
                  </div>
                  <div className="flex flex-col">
                    <span className="text-label-md font-label-md text-primary font-semibold">
                      Plano
                    </span>
                    {' '}
                    <span className="hidden sm:inline text-body-sm font-body-sm text-on-surface-variant">
                      Escolha ideal
                    </span>
                  </div>
                </li>
                <li className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <div className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface-variant flex items-center justify-center text-label-md font-label-md shrink-0">
                    2
                  </div>
                  <div className="flex flex-col">
                    <span className="text-label-md font-label-md text-on-surface-variant">
                      Instituição
                    </span>
                    {' '}
                    <span className="hidden sm:inline text-body-sm font-body-sm text-outline">
                      Dados da Matriz
                    </span>
                  </div>
                </li>
                <li className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <div className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface-variant flex items-center justify-center text-label-md font-label-md shrink-0">
                    3
                  </div>
                  <div className="flex flex-col">
                    <span className="text-label-md font-label-md text-on-surface-variant">
                      Pagamento
                    </span>
                    {' '}
                    <span className="hidden sm:inline text-body-sm font-body-sm text-outline">
                      Faturamento
                    </span>
                  </div>
                </li>
                <li className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <div className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface-variant flex items-center justify-center text-label-md font-label-md shrink-0">
                    4
                  </div>
                  <div className="flex flex-col">
                    <span className="text-label-md font-label-md text-on-surface-variant">
                      Confirmação
                    </span>
                    {' '}
                    <span className="hidden sm:inline text-body-sm font-body-sm text-outline">
                      Acesso liberado
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>
        </div>
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">
              Escolha o plano ideal para sua instituição
            </h1>
            <p className="mt-2 text-body-lg font-body-lg text-on-surface-variant">
              Centralize documentos oficiais entre Matriz e Polos com versionamento auditável.
            </p>
          </div>
          <div className="inline-flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant self-start md:self-auto">
            <button className="px-4 py-2 rounded-lg text-label-lg font-label-lg bg-surface-container-lowest text-on-surface shadow-sm transition-all duration-150" id="btn-mensal" onClick={(e) => { w().setBilling('mensal'); }} type="button">
              Mensal
            </button>
            {' '}
            <button className="px-4 py-2 rounded-lg text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-150 flex items-center gap-2" id="btn-anual" onClick={(e) => { w().setBilling('anual'); }} type="button">
              <span>
                Anual
              </span>
              {' '}
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant text-label-sm font-label-sm">
                Economize 20%
              </span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="plan-card cursor-pointer rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between transition-all duration-150 hover:border-primary-container hover:shadow-md" id="card-essencial" onClick={(e) => { w().selectPlan('essencial'); }} role="button" tabIndex={0}>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-title-lg font-title-lg text-on-surface">
                      Essencial
                    </h2>
                    <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center plan-radio">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-container hidden plan-radio-dot"></div>
                    </div>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mb-5">
                    Para escolas independentes organizando a secretaria.
                  </p>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-headline-md font-headline-md text-on-surface" id="price-essencial">
                        R$ 199
                      </span>
                      {' '}
                      <span className="text-body-sm font-body-sm text-on-surface-variant">
                        /mês
                      </span>
                    </div>
                    <p className="text-body-sm font-body-sm text-secondary hidden" id="anual-note-essencial">
                      Cobrado anualmente
                    </p>
                  </div>
                  <ul className="space-y-3 text-body-sm font-body-sm text-on-surface-variant mb-6">
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        1 Matriz + até 2 Polos
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        50 GB de armazenamento
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        Versionamento básico
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-outline-variant/60 text-center">
                  <span className="text-label-lg font-label-lg text-primary plan-cta">
                    Selecionar plano
                  </span>
                </div>
              </div>
              <div className="plan-card relative cursor-pointer rounded-xl bg-surface-container-lowest border-2 border-primary-container p-6 flex flex-col justify-between shadow-md transition-all duration-150" id="card-profissional" onClick={(e) => { w().selectPlan('profissional'); }} role="button" tabIndex={0}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary-container text-on-primary text-label-sm font-label-sm whitespace-nowrap shadow-sm">
                  Mais escolhido
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-title-lg font-title-lg text-primary">
                      Profissional
                    </h2>
                    <div className="w-5 h-5 rounded-full border-2 border-primary-container flex items-center justify-center plan-radio">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-container plan-radio-dot"></div>
                    </div>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mb-5">
                    Ideal para instituições com múltiplos polos e auditoria ativa.
                  </p>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-headline-md font-headline-md text-on-surface" id="price-profissional">
                        R$ 449
                      </span>
                      {' '}
                      <span className="text-body-sm font-body-sm text-on-surface-variant">
                        /mês
                      </span>
                    </div>
                    <p className="text-body-sm font-body-sm text-secondary hidden" id="anual-note-profissional">
                      Cobrado anualmente
                    </p>
                  </div>
                  <ul className="space-y-3 text-body-sm font-body-sm text-on-surface-variant mb-6">
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        1 Matriz + até 8 Polos
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        250 GB de armazenamento
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        Histórico completo &amp; trilhas
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        Assinatura e carimbo digital
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-outline-variant/60 text-center">
                  <span className="text-label-lg font-label-lg text-primary font-semibold plan-cta">
                    Plano selecionado
                  </span>
                </div>
              </div>
              <div className="plan-card cursor-pointer rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between transition-all duration-150 hover:border-primary-container hover:shadow-md" id="card-rede" onClick={(e) => { w().selectPlan('rede'); }} role="button" tabIndex={0}>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-title-lg font-title-lg text-on-surface">
                      Rede
                    </h2>
                    <div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center plan-radio">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-container hidden plan-radio-dot"></div>
                    </div>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mb-5">
                    Para grandes grupos educacionais e redes de ensino.
                  </p>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-headline-md font-headline-md text-on-surface" id="price-rede">
                        R$ 899
                      </span>
                      {' '}
                      <span className="text-body-sm font-body-sm text-on-surface-variant">
                        /mês
                      </span>
                    </div>
                    <p className="text-body-sm font-body-sm text-secondary hidden" id="anual-note-rede">
                      Cobrado anualmente
                    </p>
                  </div>
                  <ul className="space-y-3 text-body-sm font-body-sm text-on-surface-variant mb-6">
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        1 Matriz + até 25 Polos
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        1 TB de armazenamento
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        API dedicada &amp; SSO
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check
                      </span>
                      {' '}
                      <span>
                        Gerente de conta exclusivo
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-outline-variant/60 text-center">
                  <span className="text-label-lg font-label-lg text-primary plan-cta">
                    Selecionar plano
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      hub
                    </span>
                  </div>
                  <div>
                    <h3 className="text-title-md font-title-md text-on-surface">
                      Polos adicionais
                    </h3>
                    <p className="text-body-md font-body-md text-on-surface-variant mt-0.5">
                      Precisa conectar mais unidades? Adicione polos extras sob demanda.
                    </p>
                    <p className="text-label-md font-label-md text-primary mt-1" id="polo-unit-price">
                      R$ 49,00 / mês por polo adicional
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <button aria-label="Remover polo adicional" className="w-10 h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low flex items-center justify-center transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed" id="btn-polo-minus" onClick={(e) => { w().updatePolos(-1); }} type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      remove
                    </span>
                  </button>
                  {' '}
                  <span className="w-10 text-center text-title-md font-title-md text-on-surface tabular-nums" id="polo-count">
                    0
                  </span>
                  {' '}
                  <button aria-label="Adicionar polo adicional" className="w-10 h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low flex items-center justify-center transition-colors duration-150" id="btn-polo-plus" onClick={(e) => { w().updatePolos(1); }} type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      add
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
              <h2 className="text-title-lg font-title-lg text-on-surface pb-4 border-b border-outline-variant">
                Resumo do pedido
              </h2>
              <div className="py-5 space-y-4 border-b border-outline-variant">
                <div className="flex items-center justify-between">
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    Plano selecionado
                  </span>
                  {' '}
                  <span className="text-label-lg font-label-lg text-on-surface font-semibold" id="summary-plan-name">
                    Profissional
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    Periodicidade
                  </span>
                  {' '}
                  <span className="text-label-lg font-label-lg text-on-surface" id="summary-billing">
                    Mensal
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-md font-body-md text-on-surface-variant">
                    Polos adicionais
                  </span>
                  {' '}
                  <span className="text-label-lg font-label-lg text-on-surface tabular-nums" id="summary-polos">
                    0x (R$ 0,00)
                  </span>
                </div>
              </div>
              <div className="py-5 space-y-3">
                <div className="flex items-center justify-between text-body-md font-body-md text-on-surface-variant">
                  <span>
                    Subtotal
                  </span>
                  {' '}
                  <span className="tabular-nums" id="summary-subtotal">
                    R$ 449,00
                  </span>
                </div>
                <div className="flex items-center justify-between text-title-lg font-title-lg text-on-surface pt-2 border-t border-outline-variant/60">
                  <span>
                    Total
                  </span>
                  <div className="text-right">
                    <span className="tabular-nums text-primary" id="summary-total">
                      R$ 449,00
                    </span>
                    {' '}
                    <span className="block text-body-sm font-body-sm text-on-surface-variant font-normal" id="summary-period-label">
                      por mês
                    </span>
                  </div>
                </div>
              </div>
              <button className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-container text-on-primary text-label-lg font-label-lg shadow-sm hover:bg-primary transition-all duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/contratar-instituicao" type="button">
                <span>
                  Continuar para Instituição
                </span>
                {' '}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
              <div className="mt-4 flex items-center justify-center gap-2 text-body-sm font-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  lock
                </span>
                {' '}
                <span>
                  Ambiente seguro • Cancele quando quiser
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
