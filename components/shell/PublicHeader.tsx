'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/servicos', label: 'Serviços' },
  { href: '/planos', label: 'Planos' },
  { href: '/contato', label: 'Contato' },
];

/** Cabeçalho único das páginas públicas (site, contratação, legal). */
export default function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const base = pathname.startsWith('/estados/') ? '/' + pathname.replace('/estados/', '').split('--')[0] : pathname;
  const isActive = (href: string) => base === href;

  return (
    <header className="bg-surface sticky top-0 z-50 shadow-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-container text-on-primary shadow-sm">
            <span className="material-symbols-outlined text-[20px]">account_tree</span>
          </div>
          <span className="text-title-lg font-title-lg font-bold tracking-tight text-on-surface">DocVers</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`text-label-lg font-label-lg transition-colors duration-150 hover:text-primary ${
                isActive(l.href) ? 'font-semibold text-primary' : 'text-on-surface-variant'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/entrar" className="rounded-lg px-4 py-2 text-label-lg font-label-lg text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low hover:text-primary">
            Entrar
          </Link>
          <Link href="/contratar" className="rounded-lg bg-primary-container px-5 py-2.5 text-label-lg font-label-lg text-on-primary transition-all duration-150 hover:bg-primary active:scale-[0.98]">
            Contratar
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-low md:hidden"
        >
          <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
        </button>
      </div>

      {open && (
        <div className="space-y-3 bg-surface-container-lowest px-6 py-4 shadow-md md:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block py-2 text-label-lg font-label-lg text-on-surface-variant hover:text-primary">
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-3">
            <Link href="/entrar" className="w-full rounded-lg border border-outline-variant py-2.5 text-center text-label-lg font-label-lg text-on-surface">
              Entrar
            </Link>
            <Link href="/contratar" className="w-full rounded-lg bg-primary-container py-2.5 text-center text-label-lg font-label-lg text-on-primary">
              Contratar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
