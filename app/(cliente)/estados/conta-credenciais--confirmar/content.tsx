import Link from 'next/link';

export default function Content() {
  return (
    <>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant mb-2">
            <span>
              Matriz São Paulo
            </span>
            {' '}
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            {' '}
            <span className="text-on-surface font-medium">
              Conta
            </span>
          </div>
          <h1 className="text-headline-lg font-headline-lg text-on-surface">
            Conta
          </h1>
          <p className="text-body-md font-body-md text-on-surface-variant mt-1">
            Gerencie dados institucionais, segurança e integrações da sua rede de ensino.
          </p>
        </div>
        <div className="flex items-center gap-6 border-b border-outline-variant mb-8 overflow-x-auto">
          <button className="pb-3 text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap cursor-pointer" data-href="/cliente/conta" type="button">
            Dados da Instituição
          </button>
          {' '}
          <button className="pb-3 text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap cursor-pointer" data-href="/cliente/conta" type="button">
            Polos Conectados
          </button>
          {' '}
          <button className="pb-3 text-label-lg font-label-lg text-primary border-b-2 border-primary font-semibold whitespace-nowrap cursor-pointer" data-href="/cliente/conta-credenciais" type="button">
            Credenciais de API
          </button>
          {' '}
          <button className="pb-3 text-label-lg font-label-lg text-on-surface-variant whitespace-nowrap" data-soon="1" type="button">
            Auditoria &amp; Logs
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-headline-sm font-headline-sm text-on-surface">
                    Chaves de Acesso da API
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-label-sm bg-secondary-container text-on-secondary-container">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {' '}
                    Ativa
                  </span>
                </div>
                <p className="text-body-md font-body-md text-on-surface-variant mt-1">
                  Utilize estas credenciais para integrar o sistema acadêmico (ERP) ao repositório DocVers.
                </p>
              </div>
              <button className="px-4 py-2 rounded-lg text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-error flex items-center gap-2 cursor-pointer" data-href="/estados/conta-credenciais--confirmar" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                {' '}
                Gerar novas credenciais
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-label-md font-label-md text-on-surface-variant mb-1.5">
                  Client ID
                </label>
                <div className="flex items-center gap-2">
                  <input className="w-full h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface" readOnly type="text" defaultValue="dv_live_98f2a1c4e7b04d3a8c12" />
                  {' '}
                  <button className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      content_copy
                    </span>
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-label-md font-label-md text-on-surface-variant mb-1.5">
                  Client Secret
                </label>
                <div className="flex items-center gap-2">
                  <input className="w-full h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface" readOnly type="password" defaultValue="••••••••••••••••••••••••••••••••" />
                  {' '}
                  <button className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      visibility
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-title-md font-title-md text-on-surface mb-2">
                Última Rotação
              </h3>
              <p className="text-body-sm font-body-sm text-on-surface-variant">
                As chaves atuais foram emitidas em 14 de janeiro de 2025 por Mariana Costa (Diretoria de TI).
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-outline-variant flex items-center justify-between text-body-sm font-body-sm">
              <span className="text-on-surface-variant">
                Escopo
              </span>
              {' '}
              <span className="text-primary font-medium">
                Matriz + 12 Polos
              </span>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-surface-container-low dark:bg-inverse-surface w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-6 py-8 max-w-7xl mx-auto gap-6">
          <div className="flex items-center gap-3">
            <span className="text-title-md font-title-md text-on-surface dark:text-inverse-on-surface">
              DocVers
            </span>
            {' '}
            <span className="text-body-sm font-body-sm text-on-surface-variant">
              © 2025 DocVers. Todos os direitos reservados.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/servicos" className="text-label-md font-label-md text-on-surface-variant" >
              Serviços
            </Link>
            {' '}
            <Link href="/planos" className="text-label-md font-label-md text-on-surface-variant" >
              Planos
            </Link>
            {' '}
            <Link href="/contato" className="text-label-md font-label-md text-on-surface-variant" >
              Contato
            </Link>
            {' '}
            <Link href="/legal#termos" className="text-label-md font-label-md text-on-surface-variant" >
              Termos de Uso
            </Link>
            {' '}
            <Link href="/legal#privacidade" className="text-label-md font-label-md text-on-surface-variant" >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>
      <div aria-describedby="modal-description" aria-labelledby="modal-title" aria-modal="true" className="fixed inset-0 z-40 bg-on-background/40 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6" role="dialog">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-xl border border-outline-variant shadow-2xl p-6 sm:p-7 relative z-50">
          <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-5">
            <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              warning
            </span>
          </div>
          <h2 className="text-headline-sm font-headline-sm text-on-surface mb-2.5" id="modal-title">
            Gerar novas credenciais de API?
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed mb-7" id="modal-description">
            Ao gerar novas credenciais, o Client ID e o Client Secret atuais deixarão de funcionar imediatamente. Qualquer integração ativa usando as chaves antigas será interrompida até que você atualize a configuração.
          </p>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <button className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg font-label-lg hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors duration-150 cursor-pointer" data-href="/cliente/conta-credenciais" type="button">
              Cancelar
            </button>
            {' '}
            <button className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-error text-on-error text-label-lg font-label-lg hover:opacity-95 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-error-container transition-all duration-150 cursor-pointer" data-href="/estados/conta-credenciais--novo-segredo" type="button">
              Confirmar e gerar novas
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
