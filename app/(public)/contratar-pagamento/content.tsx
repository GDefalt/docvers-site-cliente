'use client';

import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    // Payment tabs switching
    const tabs = document.querySelectorAll('.payment-tab');
    const panels = {
      cartao: document.getElementById('panel-cartao'),
      pix: document.getElementById('panel-pix'),
      boleto: document.getElementById('panel-boleto')
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        tabs.forEach(t => {
          const isSelected = t === tab;
          t.setAttribute('aria-selected', isSelected);
          if (isSelected) {
            t.classList.add('text-primary', 'bg-surface-container-lowest', 'border-primary-container');
            t.classList.remove('text-on-surface-variant', 'border-transparent');
          } else {
            t.classList.remove('text-primary', 'bg-surface-container-lowest', 'border-primary-container');
            t.classList.add('text-on-surface-variant', 'border-transparent');
          }
        });
        Object.keys(panels).forEach(key => {
          panels[key].classList.toggle('hidden', key !== target);
        });
      });
    });

    // Copy Pix code
    const copyBtn = document.getElementById('copy-pix-btn');
    const pixInput = document.getElementById('pix-code');
    const copyText = document.getElementById('copy-text');
    const copyIcon = document.getElementById('copy-icon');

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(pixInput.value).then(() => {
        copyText.textContent = 'Código copiado!';
        copyIcon.textContent = 'check';
        copyBtn.classList.add('border-secondary', 'text-secondary');
        setTimeout(() => {
          copyText.textContent = 'Copiar código';
          copyIcon.textContent = 'content_copy';
          copyBtn.classList.remove('border-secondary', 'text-secondary');
        }, 2500);
      });
    });

    // 30-minute countdown timer
    let timeLeft = 29 * 60 + 59;
    const timerEl = document.getElementById('pix-timer');
    setInterval(() => {
      if (timeLeft <= 0) return;
      timeLeft--;
      const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
      const seconds = String(timeLeft % 60).padStart(2, '0');
      timerEl.textContent = \`\${minutes}:\${seconds}\`;
    }, 1000);
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-label-sm font-label-sm text-primary bg-primary-fixed px-2.5 py-1 rounded-full mb-2">
                <span className="material-symbols-outlined text-[14px]">
                  lock
                </span>
                {' '}
                Ambiente Seguro
              </span>
              <h1 className="font-headline-md text-headline-md text-on-surface">
                Contratar DocVers
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Finalize sua assinatura institucional para liberar o acesso à Matriz e Polos.
              </p>
            </div>
          </div>
          <nav aria-label="Progresso da contratação" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5">
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="font-label-sm text-label-sm text-secondary">
                    Passo 1
                  </p>
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    Plano e Unidades
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="font-label-sm text-label-sm text-secondary">
                    Passo 2
                  </p>
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    Dados da Instituição
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 font-label-lg text-label-lg ring-4 ring-primary-fixed">
                  3
                </span>
                <div className="min-w-0">
                  <p className="font-label-sm text-label-sm text-primary">
                    Passo 3 • Atual
                  </p>
                  <p className="font-title-md text-title-md text-primary truncate">
                    Pagamento
                  </p>
                </div>
              </li>
            </ol>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Escolha a forma de pagamento
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Selecione o método de sua preferência para ativar sua conta.
              </p>
            </div>
            <div aria-label="Métodos de pagamento" className="grid grid-cols-3 border-b border-outline-variant bg-surface-container-low" role="tablist">
              <button aria-selected="false" className="payment-tab flex items-center justify-center gap-2 py-3.5 px-3 font-label-lg text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent transition-colors duration-150" data-tab="cartao" role="tab" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  credit_card
                </span>
                {' '}
                <span className="truncate">
                  Cartão de crédito
                </span>
              </button>
              {' '}
              <button aria-selected="true" className="payment-tab flex items-center justify-center gap-2 py-3.5 px-3 font-label-lg text-label-lg text-primary bg-surface-container-lowest border-b-2 border-primary-container transition-colors duration-150" data-tab="pix" role="tab" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  qr_code_2
                </span>
                {' '}
                <span className="truncate">
                  Pix
                </span>
              </button>
              {' '}
              <button aria-selected="false" className="payment-tab flex items-center justify-center gap-2 py-3.5 px-3 font-label-lg text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent transition-colors duration-150" data-tab="boleto" role="tab" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  receipt_long
                </span>
                {' '}
                <span className="truncate">
                  Boleto bancário
                </span>
              </button>
            </div>
            <div className="p-6 space-y-6" id="panel-pix" role="tabpanel">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed-variant border border-tertiary-fixed-dim">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5 sm:mt-0">
                    schedule
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg">
                      Este código Pix expira em 30 minutos
                    </p>
                    <p className="font-body-sm text-body-sm">
                      Após o pagamento, a liberação da sua plataforma é imediata.
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-title-md text-title-md tabular-nums shrink-0 self-start sm:self-center">
                  <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                  {' '}
                  <span id="pix-timer">
                    29:59
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-xl bg-surface-container-low border border-outline-variant">
                  <div className="p-3 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm">
                    <img alt="" className="w-44 h-44 object-contain rounded-lg" data-alt="A crisp, high-contrast black and white QR code centered on a clean pure white square background, designed for instant Pix mobile banking payment scanning, framed in a minimalist modern SaaS interface with subtle slate borders and soft ambient lighting." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdea0jiiVeWjWk1gxBssCgfQCps4N4tfPzhJYyserB1n4KxtYqVpbxbABw0v4YAueNddMYyDDz47ot28-82avafV7pm5FrT0174DBe8M9tyXUzCAbf4mXtPKnPxade_-G35zdfyFdfAcJfFw9Jucd9U2hw12BiaQoZMd4kSW5_VLO0koMeWZuhGoBFHtLTTLsMyYJ4G8OY7VpNf7VVuFJscc2TY7hAlGoio_Xq" />
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary">
                    <span className="material-symbols-outlined text-[16px]">
                      bolt
                    </span>
                    {' '}
                    Aprovação instantânea
                  </span>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Como pagar com Pix:
                  </h3>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Abra o aplicativo do seu banco ou instituição financeira e acesse a área
                        {' '}
                        <strong className="font-medium text-on-surface">
                          Pix
                        </strong>
                        .
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Escolha
                        {' '}
                        <strong className="font-medium text-on-surface">
                          Pagar com QR Code
                        </strong>
                        {' '}
                        e aponte a câmera para o código ao lado, ou use o
                        {' '}
                        <strong className="font-medium text-on-surface">
                          Pix Copia e Cola
                        </strong>
                        {' '}
                        abaixo.
                      </p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Confira os dados da
                        {' '}
                        <strong className="font-medium text-on-surface">
                          DocVers Tecnologia Educacional
                        </strong>
                        {' '}
                        e confirme o pagamento.
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="pt-2">
                <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="pix-code">
                  Código Pix Copia e Cola
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input className="flex-1 h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant text-body-sm font-body-sm text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" id="pix-code" readOnly type="text" defaultValue="00020126580014br.gov.bcb.pix0136docvers-pagamentos-institucional-984252040000530398654071490.005802BR5925DOCVERS TECNOLOGIA LTDA6009SAO PAULO62070503***6304E2B1" />
                  {' '}
                  <button className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low hover:border-primary-container transition-all duration-150 active:scale-[0.98] shrink-0" id="copy-pix-btn" type="button">
                    <span className="material-symbols-outlined text-[18px]" id="copy-icon">
                      content_copy
                    </span>
                    {' '}
                    <span id="copy-text">
                      Copiar código
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="hidden p-6 space-y-4" id="panel-cartao" role="tabpanel">
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">
                  credit_card
                </span>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Pague com cartão de crédito corporativo ou institucional em até 12x.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                    Número do cartão
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" placeholder="0000 0000 0000 0000" type="text" />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                    Validade
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" placeholder="MM/AA" type="text" />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                    CVV
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" placeholder="123" type="text" />
                </div>
              </div>
            </div>
            <div className="hidden p-6 space-y-4" id="panel-boleto" role="tabpanel">
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  info
                </span>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Compensação em até 2 dias úteis
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    O boleto será gerado após a confirmação e enviado para o e-mail financeiro da instituição.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Resumo do pedido
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                Ativo na hora
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Plano Institucional Pro
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    1 Matriz + até 10 Polos conectados
                  </p>
                </div>
                <span className="font-title-md text-title-md text-on-surface tabular-nums">
                  R$ 1.490,00
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant pt-2 border-t border-outline-variant">
                <span>
                  Periodicidade
                </span>
                {' '}
                <span className="font-label-lg text-label-lg text-on-surface">
                  Anual (12 meses)
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
                <span>
                  Armazenamento versionado
                </span>
                {' '}
                <span className="font-label-lg text-label-lg text-on-surface">
                  2 TB
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm font-body-sm text-secondary">
                <span>
                  Desconto Pix à vista
                </span>
                {' '}
                <span className="font-label-lg text-label-lg">
                  - R$ 0,00
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-title-md text-title-md text-on-surface">
                  Total
                </span>
                {' '}
                <span className="font-headline-md text-headline-md text-primary tabular-nums">
                  R$ 1.490,00
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-right">
                Pagamento único via Pix
              </p>
            </div>
            <button className="w-full h-11 px-6 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm cursor-pointer" data-href="/contratar-confirmacao" id="confirm-payment-btn" type="button">
              <span>
                Confirmar pagamento
              </span>
              {' '}
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
            <div className="flex items-center justify-center gap-2 text-body-sm font-body-sm text-on-surface-variant pt-1">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                verified_user
              </span>
              {' '}
              <span>
                Nota fiscal emitida automaticamente após compensação
              </span>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
