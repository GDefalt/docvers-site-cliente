import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 min-w-0 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  Colégio Horizonte Educacional
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md">
                  Matriz
                </span>
                {' '}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-label-md text-label-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                  {' '}
                  Inativa
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-outline">
                  domain
                </span>
                {' '}
                <span>
                  CNPJ: 12.345.678/0001-90
                </span>
                {' '}
                <span className="text-outline-variant">
                  •
                </span>
                {' '}
                <span>
                  Modo somente leitura
                </span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors focus:outline-none focus:ring-2 focus:ring-primary" data-soon="1" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                {' '}
                <span>
                  Exportar dados
                </span>
              </button>
            </div>
          </section>
          <section aria-live="polite" className="rounded-xl bg-error-container border border-error/30 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-error text-on-error flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    warning
                  </span>
                </div>
                <div className="space-y-1">
                  <h2 className="font-headline-sm text-headline-sm text-on-error-container">
                    Seus dados serão excluídos em 23 dias
                  </h2>
                  <p className="font-body-md text-body-md text-on-error-container/90 max-w-2xl">
                    Sua assinatura está inativa. Todos os documentos da Matriz e dos Polos permanecerão disponíveis apenas para leitura até o encerramento do prazo de retenção.
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer" data-href="/cliente/conta-plano" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    restart_alt
                  </span>
                  {' '}
                  <span>
                    Reativar conta
                  </span>
                </button>
              </div>
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                      receipt_long
                    </span>
                    <h3 className="font-title-lg text-title-lg text-on-surface">
                      Plano e contrato
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm">
                    Arquivado
                  </span>
                </div>
                <dl className="mt-5 space-y-4">
                  <div className="flex items-center justify-between py-1">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Plano
                    </dt>
                    <dd className="font-title-md text-title-md text-on-surface">
                      Profissional
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-1 border-t border-outline-variant/50 pt-3">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Início
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface font-medium tabular-nums">
                      01/04/2024
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-1 border-t border-outline-variant/50 pt-3">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Vencimento
                    </dt>
                    <dd className="font-body-md text-body-md text-error font-medium tabular-nums">
                      01/02/2025 — Inativo
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant">
                <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer" data-href="/cliente/conta-plano" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    restart_alt
                  </span>
                  {' '}
                  <span>
                    Reativar conta
                  </span>
                </button>
              </div>
            </section>
            <section className="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                    data_usage
                  </span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Resumo de utilização
                  </h3>
                </div>
                <Link href="/cliente/conta-plano" className="font-label-lg text-label-lg text-primary hover:underline inline-flex items-center gap-1" >
                  <span>
                    Ver detalhes
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="mt-5 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Armazenamento
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant tabular-nums">
                      185 GB de 250 GB
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-outline" style={{ width: "74%" }}></div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    74% utilizado — uploads bloqueados no modo inativo
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Documentos
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant tabular-nums">
                      14.280 de 20.000
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-outline" style={{ width: "71.4%" }}></div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    71,4% utilizado — arquivos preservados para consulta
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Chamadas de API no mês
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant tabular-nums">
                      0 de 100.000
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-outline" style={{ width: "0%" }}></div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Integração suspensa enquanto a conta estiver inativa
                  </p>
                </div>
              </div>
            </section>
            <section className="lg:col-span-6 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                    confirmation_number
                  </span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Chamados abertos
                  </h3>
                </div>
                <Link href="/cliente/chamados" className="font-label-lg text-label-lg text-primary hover:underline inline-flex items-center gap-1" >
                  <span>
                    Ir para Chamados
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="mt-4 divide-y divide-outline-variant/60">
                <div className="py-3.5 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <p className="font-label-lg text-label-lg text-on-surface truncate">
                      Solicitação de exportação em lote (MEC)
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      #CH-4092 • Aberto em 28/01/2025
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    Em análise
                  </span>
                </div>
                <div className="py-3.5 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <p className="font-label-lg text-label-lg text-on-surface truncate">
                      Dúvida sobre retenção de histórico escolar
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      #CH-4075 • Aberto em 19/01/2025
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                    Aguardando resposta
                  </span>
                </div>
              </div>
            </section>
            <section className="lg:col-span-6 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                    account_tree
                  </span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Polos
                  </h3>
                </div>
                <Link href="/cliente/polos" className="font-label-lg text-label-lg text-primary hover:underline inline-flex items-center gap-1" >
                  <span>
                    Gerenciar polos
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="mt-4 divide-y divide-outline-variant/60">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        apartment
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Centro — São Paulo
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        6.420 documentos
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm">
                    Inativo
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        apartment
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Campinas
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        4.810 documentos
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm">
                    Inativo
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        apartment
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Ribeirão Preto
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        3.050 documentos
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm">
                    Inativo
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
