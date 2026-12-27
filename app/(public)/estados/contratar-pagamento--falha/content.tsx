import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {' '}
                Contratação Segura
              </span>
              <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">
                Finalizar contratação
              </h1>
            </div>
            <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                lock
              </span>
              {' '}
              <span>
                Ambiente criptografado (SSL 256-bit)
              </span>
            </div>
          </div>
          <nav aria-label="Progresso da contratação" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 shadow-sm">
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm text-secondary">
                    Passo 1
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface truncate">
                    Dados da Instituição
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
                  <p className="text-label-sm font-label-sm text-secondary">
                    Passo 2
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface truncate">
                    Plano e Polos
                  </p>
                </div>
              </li>
              <li aria-current="step" className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 ring-4 ring-primary-fixed text-label-lg font-label-lg">
                  3
                </span>
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm text-primary">
                    Passo 3 • Atual
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface font-semibold truncate">
                    Pagamento
                  </p>
                </div>
              </li>
            </ol>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 space-y-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <h2 className="text-headline-sm font-headline-sm text-on-surface mb-1">
                Método de pagamento
              </h2>
              <p className="text-body-md font-body-md text-on-surface-variant mb-6">
                Escolha como deseja realizar o pagamento da assinatura institucional.
              </p>
              <div aria-label="Métodos de pagamento" className="grid grid-cols-3 gap-3 mb-6" role="tablist">
                <button aria-selected="true" className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-primary-container bg-primary-fixed/40 text-primary text-label-lg font-label-lg transition-all" role="tab" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    credit_card
                  </span>
                  {' '}
                  <span>
                    Cartão de crédito
                  </span>
                </button>
                {' '}
                <button aria-selected="false" className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface text-label-lg font-label-lg transition-all" role="tab" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    qr_code_2
                  </span>
                  {' '}
                  <span>
                    PIX
                  </span>
                </button>
                {' '}
                <button aria-selected="false" className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface text-label-lg font-label-lg transition-all" role="tab" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    receipt_long
                  </span>
                  {' '}
                  <span>
                    Boleto
                  </span>
                </button>
              </div>
              <div className="mb-6 p-4 rounded-lg bg-error-container border border-error text-on-error-container flex items-start gap-3" role="alert">
                <span className="material-symbols-outlined text-[22px] text-error shrink-0 mt-0.5">
                  error
                </span>
                <div className="space-y-1">
                  <p className="text-label-lg font-label-lg font-semibold text-on-error-container">
                    Falha no processamento do pagamento
                  </p>
                  <p className="text-body-md font-body-md text-on-error-container">
                    Pagamento não autorizado. Não foi possível processar a cobrança no cartão informado. Verifique os dados ou escolha outro método de pagamento.
                  </p>
                </div>
              </div>
              <form action="#" className="space-y-5" data-next="/contratar-confirmacao" method="POST" noValidate>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="card-number">
                    Número do cartão
                  </label>
                  <div className="relative">
                    <input aria-invalid="true" className="w-full h-10 px-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-error text-on-surface text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-error/25 focus:border-error transition-colors" id="card-number" name="card-number" placeholder="0000 0000 0000 0000" type="text" defaultValue="4532 •••• •••• 8910" />
                    {' '}
                    <span className="material-symbols-outlined text-[20px] text-error absolute right-3 top-1/2 -translate-y-1/2">
                      warning
                    </span>
                  </div>
                  <p className="mt-1.5 text-body-sm font-body-sm text-error">
                    Verifique o número do cartão ou tente outro cartão.
                  </p>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="card-name">
                    Nome impresso no cartão
                  </label>
                  {' '}
                  <input aria-invalid="true" className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-error text-on-surface text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-error/25 focus:border-error transition-colors" id="card-name" name="card-name" placeholder="Como aparece no cartão" type="text" defaultValue="MARIA CLARA S OLIVEIRA" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="card-expiry">
                      Validade
                    </label>
                    {' '}
                    <input aria-invalid="true" className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-error text-on-surface text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-error/25 focus:border-error transition-colors" id="card-expiry" name="card-expiry" placeholder="MM/AA" type="text" defaultValue="08/27" />
                  </div>
                  <div>
                    <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="card-cvv">
                      CVV
                    </label>
                    <div className="relative">
                      <input aria-invalid="true" className="w-full h-10 px-3.5 pr-10 rounded-lg bg-surface-container-lowest border border-error text-on-surface text-body-md font-body-md focus:outline-none focus:ring-2 focus:ring-error/25 focus:border-error transition-colors" id="card-cvv" name="card-cvv" placeholder="000" type="text" defaultValue="412" />
                      {' '}
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2" title="Código de segurança de 3 ou 4 dígitos">
                        help
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-outline-variant flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                  <Link href="/contratar" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-label-lg font-label-lg hover:bg-surface-container-low transition-colors" >
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_back
                    </span>
                    {' '}
                    <span>
                      Voltar para Plano e Polos
                    </span>
                  </Link>
                  {' '}
                  <button className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg font-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-all active:scale-[0.98]" type="submit">
                    <span className="material-symbols-outlined text-[18px]">
                      refresh
                    </span>
                    {' '}
                    <span>
                      Tentar novamente
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </section>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant mb-4">
                <h2 className="text-title-lg font-title-lg text-on-surface">
                  Resumo do pedido
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
                  20% OFF Anual
                </span>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-label-sm font-label-sm text-on-surface-variant mb-1">
                    Plano selecionado
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-title-md font-title-md text-on-surface">
                      Plano Institucional
                    </span>
                    {' '}
                    <span className="text-body-md font-body-md text-on-surface font-medium">
                      R$ 399,00/mês
                    </span>
                  </div>
                  <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                    1 Matriz + até 5 Polos • Armazenamento ilimitado
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between text-body-md font-body-md">
                  <span className="text-on-surface-variant">
                    Periodicidade
                  </span>
                  {' '}
                  <span className="text-on-surface font-medium">
                    Anual
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-md font-body-md">
                  <span className="text-on-surface-variant">
                    Subtotal (12 meses)
                  </span>
                  {' '}
                  <span className="text-on-surface-variant line-through">
                    R$ 5.988,00
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-md font-body-md">
                  <span className="text-secondary font-medium">
                    Desconto anual (20%)
                  </span>
                  {' '}
                  <span className="text-secondary font-medium">
                    - R$ 1.200,00
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-outline-variant mb-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-title-md font-title-md text-on-surface">
                    Total
                  </span>
                  <div className="text-right">
                    <p className="text-headline-md font-headline-md text-primary">
                      R$ 4.788,00
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      cobrado anualmente
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                  verified_user
                </span>
                <p className="text-body-sm font-body-sm text-on-surface-variant">
                  Garantia de 14 dias. Você pode cancelar ou ajustar a quantidade de polos a qualquer momento.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
