import Link from 'next/link';

export default function Content() {
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="max-w-[1440px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <section aria-label="Estado 404 — Página não encontrada" className="flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-label-md text-label-md text-on-surface-variant">
                01 / Erro de Rota
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-primary">
                404
              </span>
            </div>
            <div className="flex-1 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)] flex flex-col overflow-hidden min-h-[640px]">
              <div className="px-6 py-4 border-b border-outline-variant/50 flex items-center justify-between bg-surface">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined text-[16px]">
                      folder_managed
                    </span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface font-bold tracking-tight">
                    DocVers
                  </span>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Portal Institucional
                </span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
                <div className="w-48 h-40 mb-6 flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg">
                    <rect fill="#F2F3FF" height="128" rx="16" width="172" x="24" y="20" />
                    <rect fill="#FFFFFF" height="84" rx="8" stroke="#C5C5D4" strokeDasharray="5 4" strokeWidth="2" width="68" x="64" y="34" />
                    <line stroke="#DAE2FD" strokeLinecap="round" strokeWidth="4" x1="78" x2="118" y1="54" y2="54" />
                    <line stroke="#DAE2FD" strokeLinecap="round" strokeWidth="4" x1="78" x2="108" y1="68" y2="68" />
                    <path d="M44 68C44 63.5817 47.5817 60 52 60H82L92 70H156C160.418 70 164 73.5817 164 78V126C164 130.418 160.418 134 156 134H52C47.5817 134 44 130.418 44 126V68Z" fill="#3F51B5" />
                    <path d="M44 82C44 77.5817 47.5817 74 52 74H156C160.418 74 164 77.5817 164 82V126C164 130.418 160.418 134 156 134H52C47.5817 134 44 130.418 44 126V82Z" fill="#24389C" />
                    <rect fill="#6DF5E1" height="6" rx="3" width="28" x="56" y="88" />
                    <circle cx="150" cy="76" fill="#FFFFFF" r="24" stroke="#006B5F" strokeWidth="4" />
                    <circle cx="150" cy="76" fill="#6DF5E1" fillOpacity="0.25" r="15" />
                    <path d="M167 93L184 110" stroke="#006B5F" strokeLinecap="round" strokeWidth="6" />
                    <path d="M146.5 71.5C146.5 69.2909 148.291 67.5 150.5 67.5C152.709 67.5 154.5 69.2909 154.5 71.5C154.5 73.2 153.4 74.4 151.8 75.1C150.6 75.6 150 76.4 150 77.8V79" stroke="#24389C" strokeLinecap="round" strokeWidth="2.5" />
                    <circle cx="150" cy="83.5" fill="#24389C" r="1.5" />
                  </svg>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  {' '}
                  Erro 404
                </span>
                <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
                  Página não encontrada
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-8">
                  O documento ou página que você procura pode ter sido movido, arquivado ou removido da sua unidade.
                </p>
                <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed-dim shadow-sm cursor-pointer" data-href="/" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    home
                  </span>
                  {' '}
                  Voltar para a página inicial
                </button>
              </div>
              <div className="px-6 py-3 bg-surface-container-low/60 border-t border-outline-variant/40 text-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  DocVers • Gestão Documental Escolar
                </span>
              </div>
            </div>
          </section>
          <section aria-label="Estado 500 — Algo deu errado" className="flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-label-md text-label-md text-on-surface-variant">
                02 / Erro Interno
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-error">
                500
              </span>
            </div>
            <div className="flex-1 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)] flex flex-col overflow-hidden min-h-[640px]">
              <div className="px-6 py-4 border-b border-outline-variant/50 flex items-center justify-between bg-surface">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined text-[16px]">
                      folder_managed
                    </span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface font-bold tracking-tight">
                    DocVers
                  </span>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Portal Institucional
                </span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
                <div className="w-48 h-40 mb-6 flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg">
                    <rect fill="#F2F3FF" height="128" rx="16" width="172" x="24" y="20" />
                    <rect fill="#FFFFFF" height="68" rx="6" stroke="#3F51B5" strokeWidth="2.5" width="48" x="44" y="54" />
                    <rect fill="#DAE2FD" height="8" rx="2" width="10" x="54" y="66" />
                    <rect fill="#DAE2FD" height="8" rx="2" width="10" x="72" y="66" />
                    <rect fill="#DAE2FD" height="8" rx="2" width="10" x="54" y="82" />
                    <rect fill="#DAE2FD" height="8" rx="2" width="10" x="72" y="82" />
                    <rect fill="#3F51B5" height="20" rx="2" width="16" x="60" y="102" />
                    <rect fill="#24389C" height="68" rx="6" width="48" x="128" y="54" />
                    <rect fill="#6DF5E1" height="6" rx="3" width="28" x="138" y="66" />
                    <rect fill="#BAC3FF" height="6" rx="3" width="20" x="138" y="80" />
                    <circle cx="143" cy="106" fill="#6DF5E1" r="4" />
                    <circle cx="156" cy="106" fill="#4FDBC8" r="4" />
                    <path d="M94 88H103" stroke="#006B5F" strokeLinecap="round" strokeWidth="3" />
                    <path d="M117 88H126" stroke="#006B5F" strokeLinecap="round" strokeWidth="3" />
                    <circle cx="110" cy="88" fill="#FFDAD6" r="11" stroke="#BA1A1A" strokeWidth="2" />
                    <path d="M110 83V89" stroke="#BA1A1A" strokeLinecap="round" strokeWidth="2.5" />
                    <circle cx="110" cy="93" fill="#BA1A1A" r="1.25" />
                  </svg>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-md text-label-md mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                  {' '}
                  Erro 500
                </span>
                <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
                  Algo deu errado
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-8">
                  Houve uma instabilidade temporária em nossos servidores. Nossa equipe técnica já foi notificada.
                </p>
                <div className="flex flex-col items-center gap-3 w-full max-w-xs">
                  <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-fixed-dim shadow-sm" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      refresh
                    </span>
                    {' '}
                    Tentar novamente
                  </button>
                  {' '}
                  <Link href="/contato" className="inline-flex items-center gap-1.5 px-3 py-1.5 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" >
                    <span className="material-symbols-outlined text-[16px]">
                      support_agent
                    </span>
                    {' '}
                    Falar com o suporte
                  </Link>
                </div>
              </div>
              <div className="px-6 py-3 bg-surface-container-low/60 border-t border-outline-variant/40 text-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  DocVers • Gestão Documental Escolar
                </span>
              </div>
            </div>
          </section>
          <section aria-label="Estado Em manutenção" className="flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-label-md text-label-md text-on-surface-variant">
                03 / Manutenção
              </span>
              {' '}
              <span className="font-label-sm text-label-sm text-secondary">
                Programada
              </span>
            </div>
            <div className="flex-1 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)] flex flex-col overflow-hidden min-h-[640px]">
              <div className="px-6 py-4 border-b border-outline-variant/50 flex items-center justify-between bg-surface">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined text-[16px]">
                      folder_managed
                    </span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface font-bold tracking-tight">
                    DocVers
                  </span>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Portal Institucional
                </span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
                <div className="w-48 h-40 mb-6 flex items-center justify-center">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg">
                    <rect fill="#F2F3FF" height="128" rx="16" width="172" x="24" y="20" />
                    <rect fill="#DAE2FD" height="90" rx="8" width="76" x="52" y="42" />
                    <rect fill="#FFFFFF" height="90" rx="8" stroke="#3F51B5" strokeWidth="2.5" width="76" x="62" y="34" />
                    <rect fill="#3F51B5" height="6" rx="3" width="32" x="74" y="50" />
                    <rect fill="#C5C5D4" height="5" rx="2.5" width="52" x="74" y="64" />
                    <rect fill="#C5C5D4" height="5" rx="2.5" width="44" x="74" y="76" />
                    <rect fill="#C5C5D4" height="5" rx="2.5" width="48" x="74" y="88" />
                    <circle cx="146" cy="102" fill="#006B5F" r="24" />
                    <circle cx="146" cy="102" fill="#6DF5E1" fillOpacity="0.2" r="18" />
                    <path d="M146 92V95M146 109V112M136 102H139M153 102H156M138.9 94.9L141.1 97.1M150.9 106.9L153.1 109.1M153.1 94.9L150.9 97.1M141.1 106.9L138.9 109.1" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="2.5" />
                    <circle cx="146" cy="102" r="4.5" stroke="#FFFFFF" strokeWidth="2.5" />
                  </svg>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {' '}
                  Manutenção programada
                </span>
                <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
                  Em manutenção
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-6">
                  Estamos realizando melhorias na plataforma para atender sua instituição com ainda mais agilidade e segurança.
                </p>
                <div className="w-full max-w-xs rounded-xl bg-surface-container-low border border-outline-variant p-4 text-left flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary-container/60 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[18px]">
                      schedule
                    </span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-0.5">
                      Previsão de retorno
                    </p>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      15/03/2025 às 18h00
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Horário de Brasília
                    </p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 bg-surface-container-low/60 border-t border-outline-variant/40 text-center">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  DocVers • Gestão Documental Escolar
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
