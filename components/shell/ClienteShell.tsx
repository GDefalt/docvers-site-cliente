'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Aviso from '@/components/Aviso';
import { logout, obterMe, type ApiError, type Me } from '@/lib/api';
import { SessaoContext } from '@/lib/sessao';

const NAV = [
  { key: 'visao-geral', href: '/cliente/visao-geral', label: 'Visão geral', icon: 'dashboard' },
  { key: 'documentos', href: '/cliente/documentos', label: 'Documentos', icon: 'description' },
  { key: 'polos', href: '/cliente/polos', label: 'Polos', icon: 'domain' },
  { key: 'utilizacao', href: '/cliente/utilizacao', label: 'Utilização', icon: 'bar_chart' },
  { key: 'chamados', href: '/cliente/chamados', label: 'Chamados', icon: 'confirmation_number' },
  { key: 'conta', href: '/cliente/conta', label: 'Conta', icon: 'settings' },
];

/** Descobre a seção ativa também para as rotas de /estados (ex.: /estados/chamados--vazio -> chamados). */
function sectionOf(pathname: string) {
  return pathname.replace(/^\/(cliente|estados)\//, '').split('--')[0];
}

const FILL = { fontVariationSettings: "'FILL' 1" };

/** Barra lateral + cabeçalho únicos da área do cliente. */
export default function ClienteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const section = sectionOf(pathname);
  const isActive = (key: string) => section === key || section.startsWith(key + '-') || section.startsWith(key + '/');

  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [erro, setErro] = useState('');
  // /estados/* são maquetes: não exigem sessão
  const protegida = pathname.startsWith('/cliente/');

  // revalida a sessão a cada troca de tela
  useEffect(() => {
    if (!protegida) return;
    obterMe().then(
      (dados) => {
        setMe(dados);
        setErro('');
      },
      (e: ApiError) => (e.status === 401 ? router.replace('/entrar') : setErro(e.message)),
    );
  }, [pathname, protegida, router]);

  async function sair() {
    try {
      await logout();
      router.replace('/entrar');
    } catch (e) {
      setErro((e as Error).message);
    }
  }

  const instituicao = protegida ? (me?.instituicao.nomeFantasia ?? '…') : 'Colégio Horizonte Educacional';
  const tipo = me?.instituicao.tipo === 'POLO' ? 'Polo' : 'Matriz';
  const nome = protegida ? (me?.usuario.nome ?? '…') : 'Ana Paula Mendes';
  const iniciais = nome.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

  useEffect(() => {
    setDrawer(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const out = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener('click', out);
    return () => document.removeEventListener('click', out);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      {drawer && <div className="fixed inset-0 z-30 bg-on-surface/40 lg:hidden" onClick={() => setDrawer(false)} />}

      <aside
        id="sidebar"
        className={`fixed left-0 top-0 z-40 flex h-screen w-[264px] shrink-0 flex-col justify-between border-r border-outline-variant bg-surface-container-lowest transition-transform duration-200 lg:sticky lg:translate-x-0 ${
          drawer ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-5 p-4">
          <div className="flex items-center justify-between px-2 pt-1">
            <Link href="/cliente/visao-geral" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-container text-on-primary shadow-sm">
                <span className="material-symbols-outlined" style={FILL}>description</span>
              </div>
              <span className="font-title-lg text-title-lg tracking-tight text-on-surface">DocVers</span>
            </Link>
            <button type="button" aria-label="Fechar menu" onClick={() => setDrawer(false)} className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-low lg:hidden">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-outline-variant/80 bg-surface-container-low p-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-fixed text-primary">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-label-lg text-label-lg text-on-surface">{instituicao}</p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                <span className="font-label-md text-label-md text-on-surface-variant">{tipo}</span>
              </div>
            </div>
          </div>

          <nav aria-label="Navegação principal" className="flex flex-col gap-1">
            {NAV.map((n) => {
              const on = isActive(n.key);
              return (
                <Link
                  key={n.key}
                  href={n.href}
                  aria-current={on ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-label-lg text-label-lg transition-colors ${
                    on ? 'bg-primary-fixed font-semibold text-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined" style={on ? FILL : undefined}>{n.icon}</span>
                  <span>{n.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-outline-variant p-4">
          <Link href="/contato" className="flex items-center gap-3 rounded-lg px-3 py-2 font-label-lg text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface">
            <span className="material-symbols-outlined">help</span>
            <span>Central de ajuda</span>
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-outline-variant/60 bg-surface-container-lowest px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Abrir menu" onClick={() => setDrawer(true)} className="rounded-lg p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface lg:hidden">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <Link href="/cliente/visao-geral" className="flex items-center gap-2 lg:hidden">
              <span className="font-title-lg text-title-lg font-bold tracking-tight text-on-surface">DocVers</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button type="button" aria-label="Notificações" data-soon="1" className="relative rounded-lg p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="h-6 w-px bg-outline-variant" />
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={menu}
                onClick={() => setMenu((v) => !v)}
                className="flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-1.5 transition-colors hover:border-outline-variant hover:bg-surface-container-low"
              >
                <div className="hidden flex-col items-end sm:flex">
                  <span className="font-label-lg text-label-lg leading-tight text-on-surface">{nome}</span>
                  <span className="font-label-md text-label-md leading-tight text-on-surface-variant">{instituicao} • {tipo}</span>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-fixed font-label-lg text-label-lg font-semibold text-on-primary-fixed">{iniciais}</div>
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">expand_more</span>
              </button>
              {menu && (
                <div className="absolute right-0 z-50 mt-2 w-60 rounded-xl border border-outline-variant/70 bg-surface-container-lowest py-1.5 shadow-lg">
                  <div className="border-b border-outline-variant/50 px-4 py-2.5 sm:hidden">
                    <p className="font-label-lg text-label-lg text-on-surface">{nome}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{instituicao} • {tipo}</p>
                  </div>
                  <Link href="/cliente/conta" className="flex items-center gap-2.5 px-4 py-2 font-body-md text-body-md text-on-surface transition-colors hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">manage_accounts</span>
                    Minha conta
                  </Link>
                  <Link href="/cliente/polos" className="flex items-center gap-2.5 px-4 py-2 font-body-md text-body-md text-on-surface transition-colors hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">apartment</span>
                    Trocar unidade
                  </Link>
                  <div className="my-1 border-t border-outline-variant/50" />
                  <button type="button" onClick={sair} className="flex w-full items-center gap-2.5 px-4 py-2 font-body-md text-body-md text-error transition-colors hover:bg-error-container/30">
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {protegida && erro && <div className="px-4 pt-4 lg:px-8"><Aviso tom="erro">{erro}</Aviso></div>}
        <SessaoContext.Provider value={protegida ? me : null}>{children}</SessaoContext.Provider>
      </div>
    </div>
  );
}
