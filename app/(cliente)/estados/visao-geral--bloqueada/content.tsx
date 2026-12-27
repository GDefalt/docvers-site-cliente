import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; vertical-align: middle; }`}</style>
      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                    Colégio Horizonte Educacional
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md">
                    <span className="material-symbols-outlined text-[14px]">
                      domain
                    </span>
                    {' '}
                    Matriz
                  </span>
                  {' '}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-md text-label-md">
                    <span className="w-2 h-2 rounded-full bg-error"></span>
                    {' '}
                    Bloqueada
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
                  <span>
                    CNPJ: 12.345.678/0001-90
                  </span>
                  {' '}
                  <span className="text-outline-variant">
                    •
                  </span>
                  {' '}
                  <span>
                    Visão geral da conta
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/cliente/conta-plano" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    receipt_long
                  </span>
                  {' '}
                  Faturas
                </button>
              </div>
            </div>
          </section>
          <section className="bg-error-container border border-error/40 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" role="alert">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-error text-on-error flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  gpp_bad
                </span>
              </div>
              <div>
                <h2 className="font-title-md text-title-md text-on-error-container">
                  Seu contrato expirou, o acesso está restrito
                </h2>
                <p className="font-body-md text-body-md text-on-error-container/90 mt-0.5">
                  Novos uploads, sincronizações de polos e chamadas de API estão suspensos até a regularização do plano.
                </p>
              </div>
            </div>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-error text-on-error font-label-lg text-label-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-error/40 transition-all shrink-0 cursor-pointer" data-href="/cliente/conta-plano" type="button">
              <span className="material-symbols-outlined text-[18px]">
                autorenew
              </span>
              {' '}
              Renovar agora
            </button>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">
                        verified_user
                      </span>
                    </div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Plano e contrato
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                    Expirado
                  </span>
                </div>
                <dl className="divide-y divide-outline-variant/60">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Plano
                    </dt>
                    <dd className="font-title-md text-title-md text-on-surface">
                      Profissional
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Início
                    </dt>
                    <dd className="font-body-md text-body-md text-on-surface">
                      01/04/2024
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="font-body-md text-body-md text-on-surface-variant">
                      Vencimento
                    </dt>
                    <dd className="font-label-lg text-label-lg text-error">
                      01/03/2025 — Expirado
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-error">
                    lock
                  </span>
                  {' '}
                  Renovação necessária
                </span>
                {' '}
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/cliente/conta-plano" type="button">
                  Renovar
                </button>
              </div>
            </section>
            <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      data_usage
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Resumo de utilização
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">
                    lock
                  </span>
                  {' '}
                  Somente leitura
                </span>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        cloud_done
                      </span>
                      {' '}
                      Armazenamento
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      <strong className="text-on-surface font-semibold">
                        185 GB
                      </strong>
                      {' '}
                      de 250 GB
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
                    <div className="h-full rounded-full bg-primary-container" style={{ width: "74%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        description
                      </span>
                      {' '}
                      Documentos
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      <strong className="text-on-surface font-semibold">
                        14.280
                      </strong>
                      {' '}
                      de 20.000
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
                    <div className="h-full rounded-full bg-primary-container" style={{ width: "71.4%" }}></div>
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container-low/70 border border-outline-variant/70">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-label-lg text-label-lg text-on-surface-variant flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-error">
                        api
                      </span>
                      {' '}
                      Chamadas de API no mês
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      <strong className="text-on-surface font-semibold">
                        0
                      </strong>
                      {' '}
                      de 100.000
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
                    <div className="h-full rounded-full bg-outline" style={{ width: "0%" }}></div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-error">
                      block
                    </span>
                    {' '}
                    Integração via API suspensa enquanto a conta estiver bloqueada.
                  </p>
                </div>
              </div>
            </section>
            <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      support_agent
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Chamados abertos
                  </h2>
                </div>
                <Link href="/cliente/chamados" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Ver todos em Chamados
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="divide-y divide-outline-variant/60">
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-title-md text-title-md text-on-surface truncate">
                      #CH-2048 • Dúvida sobre renovação anual e boleto
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Aberto em 02/03/2025 • Financeiro
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm shrink-0 w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    {' '}
                    Em atendimento
                  </span>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-title-md text-title-md text-on-surface truncate">
                      #CH-2031 • Exportação de atas do Polo Zona Sul
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Aberto em 26/02/2025 • Suporte Técnico
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm shrink-0 w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {' '}
                    Aguardando retorno
                  </span>
                </div>
              </div>
            </section>
            <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      account_tree
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Polos
                  </h2>
                </div>
                <Link href="/cliente/polos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Gerenciar
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="divide-y divide-outline-variant/60">
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_city
                    </span>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Centro
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        São Paulo — SP
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-[12px]">
                      lock
                    </span>
                    {' '}
                    Bloqueado
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_city
                    </span>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Zona Sul
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        São Paulo — SP
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-[12px]">
                      lock
                    </span>
                    {' '}
                    Bloqueado
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      location_city
                    </span>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Polo Campinas
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Campinas — SP
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-[12px]">
                      lock
                    </span>
                    {' '}
                    Bloqueado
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
