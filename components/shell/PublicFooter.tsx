import Link from 'next/link';

const LINKS = [
  { href: '/servicos', label: 'Serviços' },
  { href: '/planos', label: 'Planos' },
  { href: '/contato', label: 'Contato' },
  { href: '/legal#termos', label: 'Termos de Uso' },
  { href: '/legal#privacidade', label: 'Política de Privacidade' },
];

/** Rodapé único das páginas públicas. */
export default function PublicFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <span className="text-title-md font-title-md text-on-surface">DocVers</span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">© 2025 DocVers. Todos os direitos reservados.</p>
        </div>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Rodapé">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="font-label-md text-label-md text-on-surface-variant transition-colors duration-150 hover:text-primary">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
