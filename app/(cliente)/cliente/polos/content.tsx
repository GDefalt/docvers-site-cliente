'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const rows = document.querySelectorAll('.polo-row');
    const emptyState = document.getElementById('empty-state');
    const resultsCount = document.getElementById('results-count');

    function filterPolos() {
      const query = searchInput.value.trim().toLowerCase();
      const status = statusFilter.value;
      let visibleCount = 0;

      rows.forEach((row) => {
        const name = row.dataset.name.toLowerCase();
        const cnpj = row.dataset.cnpj.toLowerCase();
        const rowStatus = row.dataset.status;

        const matchesQuery = name.includes(query) || cnpj.includes(query);
        const matchesStatus = status === 'all' || rowStatus === status;

        if (matchesQuery && matchesStatus) {
          row.classList.remove('hidden');
          visibleCount++;
        } else {
          row.classList.add('hidden');
        }
      });

      if (visibleCount === 0) {
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
      }

      resultsCount.textContent = \`Exibindo \${visibleCount} de \${rows.length} polos\`;
    }

    searchInput.addEventListener('input', filterPolos);
    statusFilter.addEventListener('change', filterPolos);
  `;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile sm:font-headline-lg sm:text-headline-lg text-on-surface">
              Polos
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Gerencie as unidades vinculadas à matriz, acompanhe contratos, armazenamento e chamados em aberto.
            </p>
          </div>
          <div className="shrink-0">
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors shadow-sm cursor-pointer" data-href="/estados/polos--novo-polo" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              {' '}
              <span>
                + Novo polo
              </span>
            </button>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              {' '}
              <input className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary-container focus:ring-2 focus:ring-primary-fixed focus:outline-none transition-colors" id="search-input" placeholder="Buscar por nome ou CNPJ..." type="text" />
            </div>
            <div className="sm:w-56">
              <select aria-label="Filtrar por situação" className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-fixed focus:outline-none transition-colors" id="status-filter">
                <option value="all">
                  Todos os status
                </option>
                <option value="Ativo">
                  Ativo
                </option>
                <option value="Pendente">
                  Pendente
                </option>
                <option value="Bloqueado">
                  Bloqueado
                </option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="py-3.5 px-4 sm:px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" scope="col">
                    Nome
                  </th>
                  <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" scope="col">
                    CNPJ
                  </th>
                  <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" scope="col">
                    Situação
                  </th>
                  <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" scope="col">
                    Contrato até
                  </th>
                  <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" scope="col">
                    Armazenamento usado
                  </th>
                  <th className="py-3.5 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center" scope="col">
                    Chamados abertos
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right" scope="col">
                    Ação
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant" id="polos-table-body">
                <tr className="polo-row hover:bg-surface-container-low/60 transition-colors" data-cnpj="12.345.678/0002-71" data-name="Polo Norte - São Paulo" data-status="Ativo">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          apartment
                        </span>
                      </div>
                      <div>
                        <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                          Polo Norte - São Paulo
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Unidade Santana
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant tabular-nums whitespace-nowrap">
                    12.345.678/0002-71
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Ativo
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums whitespace-nowrap">
                    15/12/2026
                  </td>
                  <td className="py-4 px-4 min-w-[180px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center font-body-sm text-body-sm">
                        <span className="text-on-surface font-medium tabular-nums">
                          42 GB / 100 GB
                        </span>
                        {' '}
                        <span className="text-on-surface-variant tabular-nums">
                          42%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                        <div className="h-full bg-primary-container rounded-full" style={{ width: "42%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md font-semibold tabular-nums">
                      2
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/estados/polos--painel" title="Ver detalhes" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        visibility
                      </span>
                      {' '}
                      <span>
                        Ver detalhes
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="polo-row hover:bg-surface-container-low/60 transition-colors" data-cnpj="12.345.678/0003-52" data-name="Polo Sul - Campinas" data-status="Ativo">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          apartment
                        </span>
                      </div>
                      <div>
                        <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                          Polo Sul - Campinas
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Unidade Cambuí
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant tabular-nums whitespace-nowrap">
                    12.345.678/0003-52
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-md text-label-md font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Ativo
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums whitespace-nowrap">
                    30/06/2026
                  </td>
                  <td className="py-4 px-4 min-w-[180px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center font-body-sm text-body-sm">
                        <span className="text-on-surface font-medium tabular-nums">
                          78 GB / 100 GB
                        </span>
                        {' '}
                        <span className="text-on-surface-variant tabular-nums">
                          78%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                        <div className="h-full bg-primary-container rounded-full" style={{ width: "78%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full bg-surface-container-low text-on-surface-variant font-label-md text-label-md font-semibold tabular-nums">
                      0
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/estados/polos--painel" title="Ver detalhes" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        visibility
                      </span>
                      {' '}
                      <span>
                        Ver detalhes
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="polo-row hover:bg-surface-container-low/60 transition-colors" data-cnpj="12.345.678/0004-33" data-name="Polo Leste - Guarulhos" data-status="Pendente">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          apartment
                        </span>
                      </div>
                      <div>
                        <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                          Polo Leste - Guarulhos
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Unidade Centro
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant tabular-nums whitespace-nowrap">
                    12.345.678/0004-33
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-md text-label-md font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                      {' '}
                      Pendente
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface tabular-nums whitespace-nowrap">
                    10/09/2025
                  </td>
                  <td className="py-4 px-4 min-w-[180px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center font-body-sm text-body-sm">
                        <span className="text-on-surface font-medium tabular-nums">
                          15 GB / 50 GB
                        </span>
                        {' '}
                        <span className="text-on-surface-variant tabular-nums">
                          30%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                        <div className="h-full bg-primary-container rounded-full" style={{ width: "30%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-md text-label-md font-semibold tabular-nums">
                      3
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/estados/polos--painel" title="Ver detalhes" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        visibility
                      </span>
                      {' '}
                      <span>
                        Ver detalhes
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="polo-row hover:bg-surface-container-low/60 transition-colors" data-cnpj="12.345.678/0005-14" data-name="Polo Oeste - Osasco" data-status="Bloqueado">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          apartment
                        </span>
                      </div>
                      <div>
                        <p className="font-label-lg text-label-lg text-on-surface font-semibold">
                          Polo Oeste - Osasco
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Unidade Vila Yara
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant tabular-nums whitespace-nowrap">
                    12.345.678/0005-14
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label-md text-label-md font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      {' '}
                      Bloqueado
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant tabular-nums whitespace-nowrap">
                    01/02/2025
                  </td>
                  <td className="py-4 px-4 min-w-[180px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center font-body-sm text-body-sm">
                        <span className="text-on-surface font-medium tabular-nums">
                          48 GB / 50 GB
                        </span>
                        {' '}
                        <span className="text-error font-semibold tabular-nums">
                          96%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                        <div className="h-full bg-error rounded-full" style={{ width: "96%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-full bg-error-container text-on-error-container font-label-md text-label-md font-semibold tabular-nums">
                      1
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-colors cursor-pointer" data-href="/estados/polos--painel" title="Ver detalhes" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        visibility
                      </span>
                      {' '}
                      <span>
                        Ver detalhes
                      </span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="hidden py-12 px-6 text-center" id="empty-state">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant mx-auto mb-3">
              <span className="material-symbols-outlined text-[24px]">
                search_off
              </span>
            </div>
            <p className="font-title-md text-title-md text-on-surface">
              Nenhum polo encontrado
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Tente ajustar os termos de busca ou o filtro de situação.
            </p>
          </div>
          <div className="px-4 sm:px-6 py-3.5 bg-surface-container-low border-t border-outline-variant flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
            <span id="results-count">
              Exibindo 4 de 4 polos
            </span>
            {' '}
            <span>
              Matriz: Colégio Horizonte Educacional
            </span>
          </div>
        </div>
      </main>
    </>
  );
}
