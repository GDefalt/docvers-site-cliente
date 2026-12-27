'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ABAS = [
  ['/cliente/conta', 'Dados'],
  ['/cliente/conta-seguranca', 'Segurança'],
  ['/cliente/conta-credenciais', 'Credenciais'],
  ['/cliente/conta-plano', 'Plano e faturas'],
];

export default function AbasConta() {
  const atual = usePathname();
  return (
    <nav aria-label="Seções da conta" className="flex gap-6 border-b border-outline-variant mb-6 overflow-x-auto">
      {ABAS.map(([href, nome]) => (
        <Link key={href} href={href} aria-current={atual === href ? 'page' : undefined}
          className={`pb-3 border-b-2 font-label-lg text-label-lg whitespace-nowrap ${atual === href ? 'border-primary-container text-primary' : 'border-transparent text-on-surface-variant'}`}>
          {nome}
        </Link>
      ))}
    </nav>
  );
}
