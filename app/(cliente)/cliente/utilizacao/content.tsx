'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    const periodData = {
      '7d': { docs: '3.410', versions: '9.120', api: '10.840' },
      '30d': { docs: '14.280', versions: '38.940', api: '42.500' },
      '12m': { docs: '164.500', versions: '448.200', api: '512.900' }
    };

    function selectPeriod(period) {
      document.querySelectorAll('.period-btn').forEach(btn => {
        if (btn.dataset.period === period) {
          btn.classList.add('bg-surface-container-lowest', 'text-primary', 'font-semibold', 'shadow-sm');
          btn.classList.remove('text-on-surface-variant');
        } else {
          btn.classList.remove('bg-surface-container-lowest', 'text-primary', 'font-semibold', 'shadow-sm');
          btn.classList.add('text-on-surface-variant');
        }
      });

      const data = periodData[period];
      if (data) {
        document.getElementById('kpi-docs').textContent = data.docs;
        document.getElementById('kpi-versions').textContent = data.versions;
        document.getElementById('kpi-api').textContent = data.api;
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; } .tabular-nums { font-variant-numeric: tabular-nums; }`}</style>
      <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              Utilização
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Acompanhe o consumo de armazenamento, documentos, versões e chamadas de API da Matriz e Polos.
            </p>
          </div>
          <div aria-label="Selecionar período" className="inline-flex p-1 rounded-xl bg-surface-container-low border border-outline-variant/60 self-start md:self-auto" role="group">
            <button className="period-btn px-3.5 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" data-period="7d" onClick={(e) => { w().selectPeriod('7d'); }} type="button">
              7 dias
            </button>
            {' '}
            <button className="period-btn px-3.5 py-1.5 rounded-lg font-label-md text-label-md bg-surface-container-lowest text-primary font-semibold shadow-sm transition-all" data-period="30d" onClick={(e) => { w().selectPeriod('30d'); }} type="button">
              30 dias
            </button>
            {' '}
            <button className="period-btn px-3.5 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" data-period="12m" onClick={(e) => { w().selectPeriod('12m'); }} type="button">
              12 meses
            </button>
          </div>
        </div>
        <section aria-label="Indicadores principais" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  hard_drive
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-sm text-label-sm tabular-nums">
                +12 GB
              </span>
            </div>
            <div className="mt-4">
              <p className="font-label-md text-label-md text-on-surface-variant">
                Armazenamento usado
              </p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1 tabular-nums" id="kpi-storage">
                185 GB
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 tabular-nums">
                de 250 GB contratados • 74%
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  description
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-sm text-label-sm tabular-nums">
                +6,2%
              </span>
            </div>
            <div className="mt-4">
              <p className="font-label-md text-label-md text-on-surface-variant">
                Documentos
              </p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1 tabular-nums" id="kpi-docs">
                14.280
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                vs. período anterior
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  history
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-sm text-label-sm tabular-nums">
                +14,5%
              </span>
            </div>
            <div className="mt-4">
              <p className="font-label-md text-label-md text-on-surface-variant">
                Versões criadas
              </p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1 tabular-nums" id="kpi-versions">
                38.940
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                vs. período anterior
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  api
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-sm text-label-sm tabular-nums">
                +4,1%
              </span>
            </div>
            <div className="mt-4">
              <p className="font-label-md text-label-md text-on-surface-variant">
                Chamadas de API
              </p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1 tabular-nums" id="kpi-api">
                42.500
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                vs. período anterior
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  domain
                </span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                1 pendente
              </span>
            </div>
            <div className="mt-4">
              <p className="font-label-md text-label-md text-on-surface-variant">
                Polos ativos
              </p>
              <p className="font-headline-md text-headline-md text-on-surface mt-1 tabular-nums">
                3 de 4
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Sincronização em dia
              </p>
            </div>
          </div>
        </section>
        <section aria-label="Gráficos de utilização" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface">
                  Chamadas de API ao longo do tempo
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Requisições diárias no período selecionado
                </p>
              </div>
              <span className="font-label-md text-label-md text-primary bg-primary-fixed/50 px-2.5 py-1 rounded-lg tabular-nums">
                Média: 1.416/dia
              </span>
            </div>
            <div className="w-full flex-1 min-h-[220px]">
              <svg aria-label="Gráfico de linha de chamadas de API ao longo do tempo" className="w-full h-full overflow-visible" role="img" viewBox="0 0 560 220">
                <defs>
                  <linearGradient id="apiAreaGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3f51b5" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#3f51b5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <g stroke="#c5c5d4" strokeDasharray="4 4" strokeOpacity="0.45" strokeWidth="1">
                  <line x1="45" x2="545" y1="20" y2="20" />
                  <line x1="45" x2="545" y1="65" y2="65" />
                  <line x1="45" x2="545" y1="110" y2="110" />
                  <line x1="45" x2="545" y1="155" y2="155" />
                  <line strokeDasharray="0" x1="45" x2="545" y1="190" y2="190" />
                </g>
                <g fill="#454652" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="end">
                  <text x="38" y="24">
                    2.4k
                  </text>
                  <text x="38" y="69">
                    1.8k
                  </text>
                  <text x="38" y="114">
                    1.2k
                  </text>
                  <text x="38" y="159">
                    600
                  </text>
                  <text x="38" y="194">
                    0
                  </text>
                </g>
                <path d="M 45 140 C 80 132, 100 112, 130 118 C 160 124, 185 88, 215 92 C 245 96, 270 105, 300 78 C 330 52, 355 68, 385 60 C 415 52, 445 72, 475 48 C 500 30, 525 42, 545 35 L 545 190 L 45 190 Z" fill="url(#apiAreaGradient)" />
                <path d="M 45 140 C 80 132, 100 112, 130 118 C 160 124, 185 88, 215 92 C 245 96, 270 105, 300 78 C 330 52, 355 68, 385 60 C 415 52, 445 72, 475 48 C 500 30, 525 42, 545 35" fill="none" stroke="#3f51b5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                <g fill="#ffffff" stroke="#3f51b5" strokeWidth="2">
                  <circle cx="45" cy="140" r="3.5" />
                  <circle cx="130" cy="118" r="3.5" />
                  <circle cx="215" cy="92" r="3.5" />
                  <circle cx="300" cy="78" r="3.5" />
                  <circle cx="385" cy="60" r="3.5" />
                  <circle cx="475" cy="48" r="3.5" />
                  <circle cx="545" cy="35" r="3.5" />
                </g>
                <g fill="#454652" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle">
                  <text x="52" y="210">
                    01/03
                  </text>
                  <text x="135" y="210">
                    06/03
                  </text>
                  <text x="218" y="210">
                    11/03
                  </text>
                  <text x="300" y="210">
                    16/03
                  </text>
                  <text x="382" y="210">
                    21/03
                  </text>
                  <text x="465" y="210">
                    26/03
                  </text>
                  <text x="538" y="210">
                    30/03
                  </text>
                </g>
              </svg>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface">
                  Armazenamento por Polo
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Distribuição dos 185 GB utilizados
                </p>
              </div>
              <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                Total: 185 GB
              </span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-label-md text-label-md text-on-surface">
                    Polo Sul - Campinas
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface font-semibold tabular-nums">
                    78 GB
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full rounded-full bg-primary-container" style={{ width: "42.2%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-label-md text-label-md text-on-surface">
                    Polo Oeste - Osasco
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface font-semibold tabular-nums">
                    48 GB
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full rounded-full bg-primary-container/85" style={{ width: "25.9%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-label-md text-label-md text-on-surface">
                    Polo Norte - São Paulo
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface font-semibold tabular-nums">
                    42 GB
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full rounded-full bg-primary-container/70" style={{ width: "22.7%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-label-md text-label-md text-on-surface">
                    Polo Leste - Guarulhos
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface font-semibold tabular-nums">
                    15 GB
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full rounded-full bg-secondary" style={{ width: "8.1%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-label-md text-label-md text-on-surface">
                    Matriz
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md text-on-surface font-semibold tabular-nums">
                    2 GB
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                  <div className="h-full rounded-full bg-outline" style={{ width: "1.5%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section aria-label="Detalhamento e plano" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-outline-variant/50 flex items-center justify-between">
              <div>
                <h2 className="font-title-md text-title-md text-on-surface">
                  Maiores consumidores
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Consumo consolidado por unidade no período
                </p>
              </div>
              <Link href="/cliente/polos" className="font-label-md text-label-md text-primary hover:underline" >
                Ver todos os polos
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/60 border-b border-outline-variant/50">
                    <th className="py-3 px-6 font-label-md text-label-md text-on-surface-variant">
                      Unidade / Polo
                    </th>
                    <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant text-right">
                      Documentos
                    </th>
                    <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant text-right">
                      Versões
                    </th>
                    <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant text-right">
                      Armazenamento
                    </th>
                    <th className="py-3 px-6 font-label-md text-label-md text-on-surface-variant text-right">
                      % do total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40">
                  <tr className="hover:bg-primary-fixed/20 transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-primary-container"></span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface font-medium">
                          Polo Sul - Campinas
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      5.840
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      16.120
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface font-semibold text-right tabular-nums">
                      78 GB
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-right tabular-nums">
                      42,2%
                    </td>
                  </tr>
                  <tr className="hover:bg-primary-fixed/20 transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-primary-container/80"></span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface font-medium">
                          Polo Oeste - Osasco
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      3.920
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      10.450
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface font-semibold text-right tabular-nums">
                      48 GB
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-right tabular-nums">
                      25,9%
                    </td>
                  </tr>
                  <tr className="hover:bg-primary-fixed/20 transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-primary-container/60"></span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface font-medium">
                          Polo Norte - São Paulo
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      3.180
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      8.910
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface font-semibold text-right tabular-nums">
                      42 GB
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-right tabular-nums">
                      22,7%
                    </td>
                  </tr>
                  <tr className="hover:bg-primary-fixed/20 transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-secondary"></span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface font-medium">
                          Polo Leste - Guarulhos
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      1.120
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface text-right tabular-nums">
                      2.890
                    </td>
                    <td className="py-3.5 px-4 font-body-md text-body-md text-on-surface font-semibold text-right tabular-nums">
                      15 GB
                    </td>
                    <td className="py-3.5 px-6 font-body-md text-body-md text-on-surface-variant text-right tabular-nums">
                      8,1%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    Plano atual
                  </p>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">
                    Profissional
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {' '}
                  Ativo
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-tertiary-fixed/60 border border-tertiary-fixed-dim/60 mb-5">
                <span className="material-symbols-outlined text-[18px] text-on-tertiary-fixed-variant shrink-0 mt-0.5">
                  warning
                </span>
                <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant font-medium">
                  Armazenamento em 74% do limite
                </p>
              </div>
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between font-label-md text-label-md mb-1">
                    <span className="text-on-surface-variant">
                      Armazenamento
                    </span>
                    {' '}
                    <span className="text-on-surface font-semibold tabular-nums">
                      185 / 250 GB
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-primary-container" style={{ width: "74%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-label-md text-label-md mb-1">
                    <span className="text-on-surface-variant">
                      Documentos
                    </span>
                    {' '}
                    <span className="text-on-surface font-semibold tabular-nums">
                      14.280 / 20.000
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-primary-container" style={{ width: "71.4%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-label-md text-label-md mb-1">
                    <span className="text-on-surface-variant">
                      Chamadas de API
                    </span>
                    {' '}
                    <span className="text-on-surface font-semibold tabular-nums">
                      42.500 / 100.000
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-secondary" style={{ width: "42.5%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-label-md text-label-md mb-1">
                    <span className="text-on-surface-variant">
                      Polos
                    </span>
                    {' '}
                    <span className="text-on-surface font-semibold tabular-nums">
                      4 / 8
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-secondary" style={{ width: "50%" }}></div>
                  </div>
                </div>
              </div>
            </div>
            <button className="mt-6 w-full py-2.5 px-4 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-fixed cursor-pointer" data-href="/cliente/conta-plano" type="button">
              Fazer upgrade
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
