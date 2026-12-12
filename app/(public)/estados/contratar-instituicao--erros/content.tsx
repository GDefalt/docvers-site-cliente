import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="mb-8 md:mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <span className="text-label-sm font-label-sm text-primary bg-primary-fixed px-2.5 py-1 rounded-full inline-block mb-2">
                Contratação Institucional
              </span>
              <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">
                Configurar Instituição
              </h1>
              <p className="text-body-md font-body-md text-on-surface-variant mt-1">
                Informe os dados cadastrais da sua Matriz para vincular o ambiente DocVers.
              </p>
            </div>
          </div>
          <nav aria-label="Progresso da contratação" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 shadow-sm">
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm text-secondary">
                    Passo 1
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface truncate">
                    Plano e Polos
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 sm:border-l sm:border-outline-variant sm:pl-6">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 ring-4 ring-primary-fixed">
                  <span className="text-label-lg font-label-lg">
                    2
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm text-primary">
                    Passo 2 (Atual)
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface font-semibold truncate">
                    Instituição
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 sm:border-l sm:border-outline-variant sm:pl-6 opacity-60">
                <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0">
                  <span className="text-label-lg font-label-lg">
                    3
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm text-on-surface-variant">
                    Passo 3
                  </p>
                  <p className="text-label-lg font-label-lg text-on-surface-variant truncate">
                    Pagamento
                  </p>
                </div>
              </li>
            </ol>
          </nav>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-error-container border border-error rounded-xl p-4 flex items-start gap-3 shadow-sm" role="alert">
              <span className="material-symbols-outlined text-error shrink-0 mt-0.5">
                error
              </span>
              <div className="flex-1">
                <h2 className="text-title-md font-title-md text-on-error-container">
                  Não foi possível validar os dados da instituição
                </h2>
                <p className="text-body-md font-body-md text-on-error-container mt-0.5">
                  CNPJ inválido. Verifique os dígitos informados. Corrija os campos destacados em vermelho abaixo para prosseguir.
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest border-2 border-error rounded-xl p-5 shadow-sm" role="alert">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-error-container text-error flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      domain_disabled
                    </span>
                  </div>
                  <div>
                    <h3 className="text-title-md font-title-md text-error">
                      CNPJ já cadastrado
                    </h3>
                    <p className="text-body-md font-body-md text-on-surface mt-0.5">
                      Já existe uma conta vinculada a este CNPJ. Deseja fazer login?
                    </p>
                  </div>
                </div>
                <Link href="/entrar" className="inline-flex items-center justify-center gap-2 bg-error text-on-error text-label-lg font-label-lg px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity shrink-0" >
                  <span>
                    Ir para Login
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
            <form action="#" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm space-y-6" data-next="/contratar-pagamento" method="POST" noValidate>
              <div className="border-b border-outline-variant pb-4">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  Dados da Matriz
                </h2>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                  Estes dados constarão nos certificados, relatórios de auditoria e notas fiscais.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="razao-social">
                    Razão Social
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="razao-social" name="razao_social" type="text" defaultValue="Instituto Educacional Horizonte Ltda" />
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="nome-fantasia">
                    Nome Fantasia
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="nome-fantasia" name="nome_fantasia" type="text" defaultValue="Colégio Horizonte" />
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-error mb-1.5 flex items-center justify-between" htmlFor="cnpj">
                    <span>
                      CNPJ
                      {' '}
                      <span className="text-error">
                        *
                      </span>
                    </span>
                    {' '}
                    <span className="text-label-sm font-label-sm text-error">
                      Campo obrigatório
                    </span>
                  </label>
                  <div className="relative">
                    <input aria-describedby="cnpj-error" aria-invalid="true" className="w-full h-10 pl-3.5 pr-10 rounded-lg border-2 border-error bg-error-container/20 text-body-md font-body-md text-on-surface focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="cnpj" name="cnpj" type="text" defaultValue="12.345.678/0001-00" />
                    {' '}
                    <span className="material-symbols-outlined text-error text-[20px] absolute right-3 top-2.5">
                      error
                    </span>
                  </div>
                  <p className="text-body-sm font-body-sm text-error mt-1.5 flex items-center gap-1" id="cnpj-error">
                    <span>
                      CNPJ inválido. Verifique os dígitos informados.
                    </span>
                  </p>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="tipo-instituicao">
                    Tipo de Instituição
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <select className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="tipo-instituicao" name="tipo_instituicao" defaultValue="escola-basica">
                    <option value="escola-basica">
                      Educação Básica (Infantil, Fund., Médio)
                    </option>
                    <option value="ensino-superior">
                      Ensino Superior (Faculdade / Universidade)
                    </option>
                    <option value="tecnico">
                      Ensino Técnico e Profissionalizante
                    </option>
                    <option value="rede">
                      Rede de Ensino Multi-campus
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-error mb-1.5" htmlFor="email-institucional">
                    E-mail Institucional
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <input aria-describedby="email-error" aria-invalid="true" className="w-full h-10 pl-3.5 pr-10 rounded-lg border-2 border-error bg-error-container/20 text-body-md font-body-md text-on-surface focus:outline-none focus:border-error focus:ring-2 focus:ring-error-container transition-colors" id="email-institucional" name="email_institucional" type="email" defaultValue="secretaria@horizonte" />
                    {' '}
                    <span className="material-symbols-outlined text-error text-[20px] absolute right-3 top-2.5">
                      error
                    </span>
                  </div>
                  <p className="text-body-sm font-body-sm text-error mt-1.5" id="email-error">
                    Informe um endereço de e-mail válido.
                  </p>
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="cep">
                    CEP
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="cep" name="cep" type="text" defaultValue="01310-100" />
                </div>
                <div>
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="telefone">
                    Telefone Comercial
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="telefone" name="telefone" type="tel" defaultValue="(11) 3254-8900" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="endereco">
                    Endereço Completo
                    {' '}
                    <span className="text-error">
                      *
                    </span>
                  </label>
                  {' '}
                  <input className="w-full h-10 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-fixed transition-colors" id="endereco" name="endereco" type="text" defaultValue="Av. Paulista, 1000 - Bela Vista, São Paulo - SP" />
                </div>
              </div>
              <div className="pt-4 border-t border-outline-variant flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                <Link href="/contratar" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg font-label-lg px-5 py-2.5 rounded-lg hover:bg-surface-container-low transition-colors" >
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                  {' '}
                  <span>
                    Voltar ao Passo 1
                  </span>
                </Link>
                {' '}
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary text-label-lg font-label-lg px-6 py-2.5 rounded-lg shadow-sm hover:bg-primary transition-all active:scale-[0.98]" type="submit">
                  <span>
                    Continuar para Pagamento
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <h2 className="text-title-lg font-title-lg text-on-surface">
                  Resumo do pedido
                </h2>
                <span className="text-label-sm font-label-sm bg-primary-fixed text-on-primary-fixed-variant px-2.5 py-1 rounded-full">
                  Anual
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-title-md font-title-md text-on-surface">
                      Plano Institucional Pro
                    </p>
                    <p className="text-body-sm font-body-sm text-on-surface-variant">
                      1 Matriz + até 5 Polos integrados
                    </p>
                  </div>
                  <p className="text-title-md font-title-md text-on-surface whitespace-nowrap">
                    R$ 890,00
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="text-on-surface-variant">
                      Periodicidade
                    </span>
                    {' '}
                    <span className="text-on-surface font-medium">
                      Cobrança Anual (15% off)
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="text-on-surface-variant">
                      Armazenamento
                    </span>
                    {' '}
                    <span className="text-on-surface font-medium">
                      500 GB com versionamento
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="text-on-surface-variant">
                      Trilha de Auditoria
                    </span>
                    {' '}
                    <span className="text-secondary font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">
                        verified
                      </span>
                      {' '}
                      Inclusa
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t border-outline-variant pt-4 space-y-2">
                <div className="flex items-center justify-between text-body-md font-body-md text-on-surface-variant">
                  <span>
                    Subtotal mensal
                  </span>
                  {' '}
                  <span>
                    R$ 890,00 / mês
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-md font-body-md text-secondary">
                  <span>
                    Desconto anual aplicado
                  </span>
                  {' '}
                  <span>
                    - R$ 1.884,00 / ano
                  </span>
                </div>
                <div className="border-t border-outline-variant pt-3 mt-3 flex items-baseline justify-between">
                  <span className="text-title-md font-title-md text-on-surface">
                    Total anual
                  </span>
                  <div className="text-right">
                    <span className="text-headline-sm font-headline-sm text-primary">
                      R$ 10.680,00
                    </span>
                    <p className="text-label-sm font-label-sm text-on-surface-variant">
                      ou 12x de R$ 890,00
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low border border-outline-variant/60 rounded-lg p-3 flex items-center gap-2.5 text-body-sm font-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                  lock
                </span>
                {' '}
                <span>
                  Ambiente seguro com criptografia e conformidade LGPD.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
