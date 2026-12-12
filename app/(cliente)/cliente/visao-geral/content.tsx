import Link from 'next/link';

export default function Content() {
  return (
    <>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline-md text-headline-md text-on-surface">
                Colégio Horizonte Educacional
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[14px]">
                  corporate_fare
                </span>
                {' '}
                Matriz
              </span>
              {' '}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {' '}
                Ativa
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              CNPJ:
              {' '}
              <span className="font-medium text-on-surface tabular-nums">
                12.345.678/0001-90
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
            <span className="material-symbols-outlined text-[18px]">
              schedule
            </span>
            {' '}
            <span>
              Última sincronização: hoje às 09:42
            </span>
          </div>
        </section>
        <section className="bg-tertiary-fixed/70 border border-tertiary-fixed-dim rounded-xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4" role="alert">
          <div className="flex items-start sm:items-center gap-3">
            <span className="material-symbols-outlined text-tertiary text-[22px] shrink-0 mt-0.5 sm:mt-0">
              warning
            </span>
            <p className="font-body-md text-body-md text-on-tertiary-fixed-variant">
              <span className="font-semibold">
                Seu contrato vence em 12 dias (27/03/2025).
              </span>
              {' '}
              Renove agora para evitar a interrupção do acesso.
            </p>
          </div>
          <button className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-tertiary text-on-tertiary hover:bg-tertiary-container font-label-lg text-label-lg transition-colors shadow-sm cursor-pointer" data-href="/cliente/conta-plano" type="button">
            Renovar
          </button>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      workspace_premium
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Plano e contrato
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  Profissional
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/40">
                <div>
                  <dt className="font-label-md text-label-md text-on-surface-variant">
                    Plano
                  </dt>
                  <dd className="font-title-md text-title-md text-on-surface mt-0.5">
                    Profissional
                  </dd>
                </div>
                <div>
                  <dt className="font-label-md text-label-md text-on-surface-variant">
                    Ciclo
                  </dt>
                  <dd className="font-title-md text-title-md text-on-surface mt-0.5">
                    Anual
                  </dd>
                </div>
                <div>
                  <dt className="font-label-md text-label-md text-on-surface-variant">
                    Início
                  </dt>
                  <dd className="font-body-md text-body-md text-on-surface tabular-nums mt-0.5">
                    01/04/2024
                  </dd>
                </div>
                <div>
                  <dt className="font-label-md text-label-md text-on-surface-variant">
                    Vencimento
                  </dt>
                  <dd className="font-body-md text-body-md text-tertiary font-semibold tabular-nums mt-0.5">
                    27/03/2025
                  </dd>
                </div>
              </dl>
            </div>
            <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-end">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg transition-colors shadow-sm cursor-pointer" data-href="/cliente/conta-plano" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  autorenew
                </span>
                {' '}
                Renovar
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    bar_chart
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Resumo de utilização
                </h2>
              </div>
              <Link href="/cliente/conta-plano" className="font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" >
                Detalhes →
              </Link>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Armazenamento
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    <strong className="text-on-surface font-semibold">
                      185 GB
                    </strong>
                    {' '}
                    de 250 GB (74%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: "74%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Documentos
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    <strong className="text-on-surface font-semibold">
                      14.280
                    </strong>
                    {' '}
                    de 20.000 (71%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: "71%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Chamadas de API no mês
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    <strong className="text-on-surface font-semibold">
                      42.500
                    </strong>
                    {' '}
                    de 100.000 (42%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "42%" }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      support_agent
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Chamados abertos
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                  3 ativos
                </span>
              </div>
              <div className="divide-y divide-outline-variant/50">
                <Link href="/cliente/chamados" className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-container-low/60 -mx-2 px-2 rounded-lg transition-colors" >
                  <div className="min-w-0">
                    <p className="font-body-md text-body-md text-on-surface font-medium truncate">
                      <span className="text-on-surface-variant tabular-nums mr-1.5">
                        #402
                      </span>
                      {' '}
                      Integração de API com sistema acadêmico
                    </p>
                  </div>
                  <span className="self-start sm:self-center shrink-0 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                    Em andamento
                  </span>
                </Link>
                <Link href="/cliente/chamados" className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-container-low/60 -mx-2 px-2 rounded-lg transition-colors" >
                  <div className="min-w-0">
                    <p className="font-body-md text-body-md text-on-surface font-medium truncate">
                      <span className="text-on-surface-variant tabular-nums mr-1.5">
                        #398
                      </span>
                      {' '}
                      Dúvida sobre permissões do Polo Norte
                    </p>
                  </div>
                  <span className="self-start sm:self-center shrink-0 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    Aguardando resposta
                  </span>
                </Link>
                <Link href="/cliente/chamados" className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-container-low/60 -mx-2 px-2 rounded-lg transition-colors" >
                  <div className="min-w-0">
                    <p className="font-body-md text-body-md text-on-surface font-medium truncate">
                      <span className="text-on-surface-variant tabular-nums mr-1.5">
                        #391
                      </span>
                      {' '}
                      Solicitação de aumento de cota
                    </p>
                  </div>
                  <span className="self-start sm:self-center shrink-0 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    Aberto
                  </span>
                </Link>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/40">
              <Link href="/cliente/chamados" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" >
                Ver todos os chamados →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl border border-outline-variant/70 p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      hub
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Polos
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                  4 conectados
                </span>
              </div>
              <div className="divide-y divide-outline-variant/50">
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_on
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface font-medium truncate">
                      Polo Norte - São Paulo
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Ativo
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_on
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface font-medium truncate">
                      Polo Sul - Campinas
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Ativo
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_on
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface font-medium truncate">
                      Polo Leste - Guarulhos
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Ativo
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_on
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface font-medium truncate">
                      Polo Oeste - Osasco
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    {' '}
                    Pendente
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-outline-variant/40">
              <Link href="/cliente/polos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" >
                Gerenciar polos →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
