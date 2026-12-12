import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 500, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <nav aria-label="Progresso da contratação" className="mb-8 md:mb-10">
          <ol className="grid grid-cols-4 gap-2 sm:gap-4">
            <li className="flex flex-col items-center text-center gap-2">
              <div className="w-full flex items-center">
                <div className="flex-1 h-0.5 bg-transparent"></div>
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </div>
                <div className="flex-1 h-0.5 bg-secondary"></div>
              </div>
              <span className="font-label-md text-label-md text-on-surface hidden sm:block">
                1. Instituição
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-on-surface sm:hidden">
                Dados
              </span>
            </li>
            <li className="flex flex-col items-center text-center gap-2">
              <div className="w-full flex items-center">
                <div className="flex-1 h-0.5 bg-secondary"></div>
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </div>
                <div className="flex-1 h-0.5 bg-secondary"></div>
              </div>
              <span className="font-label-md text-label-md text-on-surface hidden sm:block">
                2. Plano
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-on-surface sm:hidden">
                Plano
              </span>
            </li>
            <li className="flex flex-col items-center text-center gap-2">
              <div className="w-full flex items-center">
                <div className="flex-1 h-0.5 bg-secondary"></div>
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </div>
                <div className="flex-1 h-0.5 bg-secondary"></div>
              </div>
              <span className="font-label-md text-label-md text-on-surface hidden sm:block">
                3. Pagamento
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-on-surface sm:hidden">
                Pagamento
              </span>
            </li>
            <li aria-current="step" className="flex flex-col items-center text-center gap-2">
              <div className="w-full flex items-center">
                <div className="flex-1 h-0.5 bg-secondary"></div>
                <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 ring-4 ring-secondary-container/60 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </div>
                <div className="flex-1 h-0.5 bg-transparent"></div>
              </div>
              <span className="font-label-md text-label-md text-secondary font-semibold hidden sm:block">
                4. Confirmação
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-secondary font-semibold sm:hidden">
                Concluído
              </span>
            </li>
          </ol>
        </nav>
        <section className="max-w-2xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-secondary-container/50 text-secondary flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">
              Contratação confirmada!
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-6">
              Sua instituição já está pronta para centralizar e versionar documentos entre Matriz e Polos.
            </p>
            <div className="inline-flex items-center gap-2.5 bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2.5 mb-8">
              <span className="material-symbols-outlined text-[18px] text-primary">
                receipt_long
              </span>
              {' '}
              <span className="font-label-lg text-label-lg text-on-surface">
                Pedido #DV-2025-8492
              </span>
            </div>
          </div>
          <div className="bg-surface-container-low/70 border border-outline-variant rounded-xl p-5 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant">
              <div>
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Plano contratado
                </span>
                <h2 className="font-title-lg text-title-lg text-on-surface mt-0.5">
                  DocVers Institucional
                </h2>
              </div>
              <div className="sm:text-right">
                <span className="font-title-md text-title-md text-on-surface">
                  R$ 490,00
                </span>
                {' '}
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  /mês (cobrança anual)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  apartment
                </span>
                {' '}
                <span>
                  1 Matriz + até 5 Polos
                </span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  cloud_done
                </span>
                {' '}
                <span>
                  500 GB de armazenamento
                </span>
              </div>
              <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  history
                </span>
                {' '}
                <span>
                  Versionamento ilimitado
                </span>
              </div>
            </div>
          </div>
          <div className="mb-8">
            <h3 className="font-title-md text-title-md text-on-surface mb-4">
              Próximos passos
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-secondary-container/60 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[16px]">
                    mark_email_read
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    1. E-mail de boas-vindas enviado
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Enviamos o link de ativação, credenciais iniciais e a nota fiscal para o e-mail da secretaria.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[16px]">
                    domain
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    2. Acesse o painel da Matriz
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Entre na sua conta para definir as políticas de aprovação e permissões da equipe gestora.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[16px]">
                    upload_file
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    3. Cadastre seus Polos e envie documentos
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Vincule suas unidades acadêmicas e inicie o envio e controle de versões dos arquivos oficiais.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/entrar" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed-dim" >
              <span>
                Entrar na minha conta
              </span>
              {' '}
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
            {' '}
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface border border-outline-variant font-label-lg text-label-lg px-5 py-3 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed-dim" type="button">
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              {' '}
              <span>
                Baixar comprovante
              </span>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
