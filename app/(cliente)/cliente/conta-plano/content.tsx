import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Conta
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Gerencie os dados da instituição, segurança, integrações e faturamento do seu portal.
          </p>
        </div>
        <div className="border-b border-outline-variant mb-8 overflow-x-auto">
          <nav aria-label="Abas da conta" className="flex space-x-6 min-w-max">
            <Link href="/cliente/conta" className="pb-3.5 px-1 border-b-2 border-transparent font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:border-outline-variant transition-colors" >
              Dados
            </Link>
            {' '}
            <Link href="/cliente/conta-seguranca" className="pb-3.5 px-1 border-b-2 border-transparent font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:border-outline-variant transition-colors" >
              Segurança
            </Link>
            {' '}
            <Link href="/cliente/conta-credenciais" className="pb-3.5 px-1 border-b-2 border-transparent font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:border-outline-variant transition-colors" >
              Credenciais de API
            </Link>
            {' '}
            <Link href="/cliente/conta-plano" aria-current="page" className="pb-3.5 px-1 border-b-2 border-primary font-label-lg text-label-lg text-primary font-semibold transition-colors" >
              Plano e faturas
            </Link>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Plano atual
                  </span>
                  <div className="flex items-center gap-3 mt-1">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Plano Profissional
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary-container text-on-secondary-container">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Ativo
                    </span>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-title-lg text-title-lg text-on-surface">
                    R$ 449
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Cobrança mensal
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-3.5 flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  calendar_today
                </span>
                <p className="font-body-md text-body-md text-on-surface">
                  Próxima cobrança prevista para
                  {' '}
                  <span className="font-semibold">
                    01/04/2025
                  </span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
              <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/cliente/conta-plano" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  upgrade
                </span>
                {' '}
                <span>
                  Fazer upgrade
                </span>
              </button>
              {' '}
              <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-error text-error bg-surface-container-lowest hover:bg-error-container/30 font-label-lg text-label-lg focus:outline-none focus:ring-2 focus:ring-error-container transition-colors cursor-pointer" data-href="/estados/conta-plano--cancelar" type="button">
                <span>
                  Cancelar plano
                </span>
              </button>
            </div>
          </section>
          <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-title-md text-title-md text-on-surface">
                  Método de pagamento salvo
                </h2>
                <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                  credit_card
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex items-center gap-4 mb-6">
                <div className="w-12 h-8 rounded bg-surface-container-lowest border border-outline-variant flex items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-primary font-bold tracking-wider">
                    VISA
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Visa terminado em 4532
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Expira em 08/2027
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-outline-variant">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors" data-soon="1" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {' '}
                <span>
                  Alterar cartão
                </span>
              </button>
            </div>
          </section>
          <section className="lg:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface">
                  Histórico de faturas
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Acompanhe suas mensalidades, status de pagamento e comprovantes em PDF.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant" scope="col">
                      Data
                    </th>
                    <th className="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant" scope="col">
                      Descrição
                    </th>
                    <th className="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant" scope="col">
                      Valor
                    </th>
                    <th className="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant" scope="col">
                      Status
                    </th>
                    <th className="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant text-right" scope="col">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap">
                      01/03/2025
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface font-medium">
                      Mensalidade Profissional
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap tabular-nums">
                      R$ 449,00
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-error-container text-on-error-container">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                        {' '}
                        Atrasado
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors" type="button">
                          <span>
                            Pagar agora
                          </span>
                        </button>
                        {' '}
                        <button aria-label="Baixar PDF da fatura de 01/03/2025" className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Baixar PDF" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            download
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap">
                      01/02/2025
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface font-medium">
                      Mensalidade Profissional
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap tabular-nums">
                      R$ 449,00
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary-container text-on-secondary-container">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Pago
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low font-label-md text-label-md transition-colors" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                        {' '}
                        <span>
                          Baixar PDF
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap">
                      01/01/2025
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface font-medium">
                      Mensalidade Profissional
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface whitespace-nowrap tabular-nums">
                      R$ 449,00
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary-container text-on-secondary-container">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Pago
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low font-label-md text-label-md transition-colors" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          download
                        </span>
                        {' '}
                        <span>
                          Baixar PDF
                        </span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <footer className="bg-surface-container-low border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-title-md font-title-md text-on-surface">
              DocVers
            </span>
            <p className="text-body-sm font-body-sm text-on-surface-variant">
              © 2025 DocVers. Todos os direitos reservados.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/servicos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Serviços
            </Link>
            {' '}
            <Link href="/planos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Planos
            </Link>
            {' '}
            <Link href="/contato" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Contato
            </Link>
            {' '}
            <Link href="/legal#termos" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Termos de Uso
            </Link>
            {' '}
            <Link href="/legal#privacidade" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors duration-150" >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
