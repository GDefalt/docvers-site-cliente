import Link from 'next/link';

export default function Content() {
  return (
    <div className="dv-page bg-surface text-on-surface antialiased min-h-screen">
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        <section className="bg-surface-container-lowest flex flex-col justify-between px-6 py-10 sm:px-12 lg:px-16">
          <div className="w-full max-w-md mx-auto">
            <Link href="/" className="inline-flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-primary-fixed rounded-lg" >
              <span className="w-9 h-9 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined">
                  description
                </span>
              </span>
              {' '}
              <span className="font-title-lg text-title-lg text-on-surface font-bold tracking-tight">
                DocVers
              </span>
            </Link>
          </div>
          <div className="w-full max-w-md mx-auto my-auto py-12">
            <div className="w-14 h-14 rounded-xl bg-error-container text-on-error-container flex items-center justify-center mb-6 border border-outline-variant">
              <span className="material-symbols-outlined">
                schedule
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
              Link expirado
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              O link de recuperação de senha expirou ou já foi utilizado. Solicite um novo link para continuar.
            </p>
            <button className="w-full h-11 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors duration-150 active:scale-98 focus:outline-none focus:ring-2 focus:ring-primary-fixed flex items-center justify-center shadow-sm cursor-pointer" data-href="/entrar" type="button">
              Solicitar novo link
            </button>
            <div className="mt-6">
              <Link href="/entrar" className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-on-primary-fixed-variant transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary-fixed rounded" >
                ← Voltar para o login
              </Link>
            </div>
          </div>
          <div className="w-full max-w-md mx-auto">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              DocVers • Gestão Documental Educacional
            </p>
          </div>
        </section>
        <aside className="hidden lg:flex bg-surface-container-low border-l border-outline-variant flex-col justify-center items-center p-12 relative overflow-hidden">
          <div className="w-full max-w-lg flex flex-col items-center text-center">
            <div className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm p-6 mb-8">
              <img alt="" className="w-full h-72 object-contain rounded-lg" data-alt="A clean, flat vector-style institutional illustration for an educational SaaS platform, depicting organized digital document folders, versioned files, and connected school buildings representing a central Matriz and distributed Polos. The illustration uses a calm, trustworthy light-mode palette of deep indigo, soft slate, and crisp white with subtle teal accents, set against a minimal light lavender-tinted background with soft geometric lines." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoiX45Hw9Gf-xEOH7u0hcwFF8Jm10g8eNeo7TIQR3YlQasdDtes0aF1M6hwfXvK37JQ76xacXAnyn3Y4OOitBA7XKkCIQgh_YPI3DO4xHiWTFKq6wn-YcbRcEh2iemqI4v93ndYoFZ50bNOm4hJ6kJYF62UEzpXL7sIaAQLcqAgVYs9qWYj1z51eg83uHq2xH7eT618b3fpRxid-dFKNHLNh6Zben3YsHzJv4y" />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {' '}
              Arquitetura Matriz &amp; Polos
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
              Governança documental para redes de ensino
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Centralize documentos oficiais, controle versões com rastreabilidade completa e sincronize diretrizes entre a Matriz e todos os Polos.
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
