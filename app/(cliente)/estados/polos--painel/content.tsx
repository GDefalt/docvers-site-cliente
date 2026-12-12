'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const drawer = document.getElementById('polo-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const closeBtn = document.getElementById('close-drawer-btn');
    const rows = document.querySelectorAll('.polo-row');
    const drawerTitle = document.getElementById('drawer-title');

    function openDrawer(poloName) {
      if (poloName) {
        drawerTitle.textContent = poloName;
      }
      drawer.classList.remove('hidden');
      backdrop.classList.remove('hidden');
    }

    function closeDrawer() {
      drawer.classList.add('hidden');
      backdrop.classList.add('hidden');
    }

    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    rows.forEach(row => {
      row.addEventListener('click', () => {
        rows.forEach(r => {
          r.classList.remove('bg-surface-container', 'border-l-4', 'border-primary');
        });
        row.classList.add('bg-surface-container', 'border-l-4', 'border-primary');
        openDrawer(row.getAttribute('data-polo'));
      });
    });

    document.getElementById('block-polo-btn').addEventListener('click', () => {
      const name = drawerTitle.textContent;
      if (confirm(\`Tem certeza que deseja bloquear "\${name}"?\`)) {
        alert(\`O polo "\${name}" foi bloqueado.\`);
      }
    });
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 20; vertical-align: middle; }`}</style>
      <div className="dv-toolbar flex shrink-0 items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-lowest px-4 py-3 lg:px-6">
        <span></span>
        <div className="flex items-center gap-2">
          <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors font-label-lg text-label-lg" type="button">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            {' '}
            <span>
              Exportar CSV
            </span>
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors shadow-sm font-label-lg text-label-lg cursor-pointer" data-href="/estados/polos--novo-polo" type="button">
            <span className="material-symbols-outlined text-[18px]">
              add
            </span>
            {' '}
            <span>
              Novo Polo
            </span>
          </button>
        </div>
      </div>
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Total de Polos
                </span>
                {' '}
                <span className="material-symbols-outlined text-primary text-[20px]">
                  hub
                </span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface">
                12
              </p>
              <p className="font-body-sm text-body-sm text-secondary mt-1">
                11 ativos · 1 em implantação
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Armazenamento Global
                </span>
                {' '}
                <span className="material-symbols-outlined text-primary text-[20px]">
                  cloud_done
                </span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface">
                486 GB
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                de 1.200 GB contratados
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Documentos Versionados
                </span>
                {' '}
                <span className="material-symbols-outlined text-primary text-[20px]">
                  folder_copy
                </span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface">
                42.190
              </p>
              <p className="font-body-sm text-body-sm text-secondary mt-1">
                Sincronização 99,8% em dia
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Chamados Abertos
                </span>
                {' '}
                <span className="material-symbols-outlined text-tertiary text-[20px]">
                  confirmation_number
                </span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface">
                4
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                2 aguardando resposta
              </p>
            </div>
          </section>
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {' '}
              <input className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-fixed font-body-md text-body-md" placeholder="Buscar por nome do polo, CNPJ ou cidade..." type="text" />
            </div>
            <div className="flex items-center gap-2">
              <select className="h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed">
                <option>
                  Todos os status
                </option>
                <option>
                  Ativo
                </option>
                <option>
                  Em implantação
                </option>
                <option>
                  Bloqueado
                </option>
              </select>
              {' '}
              <select className="h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed">
                <option>
                  Todas as regiões
                </option>
                <option>
                  Sudeste
                </option>
                <option>
                  Sul
                </option>
                <option>
                  Nordeste
                </option>
              </select>
            </div>
          </section>
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low">
                    <th className="py-3.5 px-5 font-label-md text-label-md text-on-surface-variant">
                      Polo / Unidade
                    </th>
                    <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant">
                      CNPJ
                    </th>
                    <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant">
                      Status
                    </th>
                    <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant">
                      Armazenamento
                    </th>
                    <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant">
                      Documentos
                    </th>
                    <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant">
                      Contrato até
                    </th>
                    <th className="py-3.5 px-5 text-right font-label-md text-label-md text-on-surface-variant">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="polo-row cursor-pointer bg-surface-container border-l-4 border-primary transition-colors" data-polo="Polo Norte - São Paulo">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[18px]">
                            school
                          </span>
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Polo Norte - São Paulo
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            polo.norte@instituicao.edu.br
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      12.345.678/0002-71
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Ativo
                      </span>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      42 GB / 100 GB
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      3.840
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      27/03/2026
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button aria-label="Abrir detalhes" className="p-1.5 rounded-lg text-primary hover:bg-primary-fixed transition-colors cursor-pointer" data-href="/cliente/polos" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          chevron_right
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="polo-row cursor-pointer hover:bg-surface-container-low transition-colors" data-polo="Polo Sul - Curitiba">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[18px]">
                            school
                          </span>
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Polo Sul - Curitiba
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            polo.sul@instituicao.edu.br
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      12.345.678/0003-52
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Ativo
                      </span>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      68 GB / 100 GB
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      4.120
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      15/08/2026
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer" data-href="/cliente/polos" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          chevron_right
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="polo-row cursor-pointer hover:bg-surface-container-low transition-colors" data-polo="Polo Centro - Belo Horizonte">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[18px]">
                            school
                          </span>
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Polo Centro - Belo Horizonte
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            polo.bh@instituicao.edu.br
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      12.345.678/0004-33
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {' '}
                        Ativo
                      </span>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      29 GB / 100 GB
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      2.190
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      10/11/2025
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer" data-href="/cliente/polos" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          chevron_right
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="polo-row cursor-pointer hover:bg-surface-container-low transition-colors" data-polo="Polo Leste - Campinas">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[18px]">
                            school
                          </span>
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Polo Leste - Campinas
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            polo.campinas@instituicao.edu.br
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      12.345.678/0005-14
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                        {' '}
                        Em implantação
                      </span>
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      4 GB / 50 GB
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      310
                    </td>
                    <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums">
                      01/04/2026
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer" data-href="/cliente/polos" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          chevron_right
                        </span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
      <div className="fixed inset-0 bg-on-surface/30 backdrop-blur-[1px] z-40 transition-opacity" id="drawer-backdrop"></div>
      <aside aria-labelledby="drawer-title" aria-modal="true" className="fixed inset-y-0 right-0 w-full max-w-[440px] bg-surface-container-lowest border-l border-outline-variant shadow-2xl z-50 flex flex-col" id="polo-drawer" role="dialog">
        <div className="px-6 py-5 border-b border-outline-variant flex items-start justify-between gap-4 bg-surface-container-lowest">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="font-headline-sm text-headline-sm text-on-surface truncate" id="drawer-title">
                Polo Norte - São Paulo
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {' '}
                Ativo
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Unidade conectada à Matriz · Sincronização em tempo real
            </p>
          </div>
          <button aria-label="Fechar painel" className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0 cursor-pointer" data-href="/cliente/polos" id="close-drawer-btn" type="button">
            <span className="material-symbols-outlined text-[22px]">
              close
            </span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <section>
            <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-3">
              Dados do Polo
            </h3>
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  CNPJ
                </span>
                {' '}
                <span className="font-label-lg text-label-lg text-on-surface tabular-nums">
                  12.345.678/0002-71
                </span>
              </div>
              <div className="h-px bg-outline-variant"></div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Contrato até
                </span>
                {' '}
                <span className="font-label-lg text-label-lg text-on-surface tabular-nums">
                  27/03/2026
                </span>
              </div>
              <div className="h-px bg-outline-variant"></div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  E-mail institucional
                </span>
                {' '}
                <a className="font-label-lg text-label-lg text-primary hover:underline truncate" href="mailto:polo.norte@instituicao.edu.br">
                  polo.norte@instituicao.edu.br
                </a>
              </div>
            </div>
          </section>
          <section>
            <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-3">
              Utilização
            </h3>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Armazenamento
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    42 GB de 100 GB
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: "42%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Documentos
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    3.840 de 5.000
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: "76.8%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Chamadas de API
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                    12.400 de 25.000
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "49.6%" }}></div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Chamados abertos
              </h3>
              <span className="font-label-sm text-label-sm text-primary">
                2 ativos
              </span>
            </div>
            <div className="space-y-2.5">
              <Link href="/cliente/chamados" className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-3.5 hover:border-primary transition-colors" >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-label-lg text-label-lg text-on-surface leading-snug">
                    Integração de notas do Polo Norte
                  </p>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    open_in_new
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                    {' '}
                    Aguardando resposta
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    #CH-1042
                  </span>
                </div>
              </Link>
              <Link href="/cliente/chamados" className="block bg-surface-container-lowest border border-outline-variant rounded-xl p-3.5 hover:border-primary transition-colors" >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-label-lg text-label-lg text-on-surface leading-snug">
                    Renovação de certificado digital A1
                  </p>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    open_in_new
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {' '}
                    Em análise
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    #CH-1038
                  </span>
                </div>
              </Link>
            </div>
          </section>
        </div>
        <div className="p-6 border-t border-outline-variant bg-surface-container-lowest">
          <div className="border border-error/40 bg-error-container/30 rounded-xl p-4">
            <div className="flex items-center gap-2 text-error mb-1.5">
              <span className="material-symbols-outlined text-[18px]">
                warning
              </span>
              <h3 className="font-label-lg text-label-lg text-error">
                Zona de perigo
              </h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-error-container mb-3.5">
              Bloquear este polo suspende imediatamente o acesso dos usuários e interrompe a sincronização de documentos com a Matriz.
            </p>
            <button className="w-full py-2.5 px-4 rounded-lg bg-error text-on-error hover:bg-on-error-container transition-colors font-label-lg text-label-lg flex items-center justify-center gap-2" id="block-polo-btn" type="button">
              <span className="material-symbols-outlined text-[18px]">
                block
              </span>
              {' '}
              <span>
                Bloquear polo
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
