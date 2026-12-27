'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function copyApiCode() {
      const code = document.getElementById('api-code-block').innerText;
      const btnText = document.getElementById('copy-api-text');
      navigator.clipboard.writeText(code).then(() => {
        btnText.textContent = 'Copiado!';
        setTimeout(() => {
          btnText.textContent = 'Copiar';
        }, 2000);
      });
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; } .no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
      <main>
        <section className="bg-surface-container-low/60 pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-label-sm mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {' '}
                Plataforma de Gestão Documental Escolar
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-4">
                Recursos completos para a gestão documental da sua rede de ensino
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Centralize documentos acadêmicos e administrativos, controle versões com segurança e conecte sua Matriz a todos os Polos em um único ambiente auditável.
              </p>
            </div>
          </div>
        </section>
        <div className="sticky top-16 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-y border-outline-variant/70">
          <div className="max-w-7xl mx-auto px-6">
            <nav aria-label="Navegação entre serviços" className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#armazenamento">
                Armazenamento e organização
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" data-soon="1" href="#">
                Versionamento
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#tags-busca">
                Tags e busca
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#matriz-polos">
                Hierarquia Matriz e Polos
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#compartilhamento">
                Compartilhamento entre polos
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#api">
                Integração via API
              </a>
              {' '}
              <a className="shrink-0 px-3.5 py-1.5 rounded-lg text-label-md font-label-md text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors" href="#suporte">
                Chamados e suporte
              </a>
            </nav>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 divide-y divide-outline-variant/50">
          <section className="py-16 md:py-20 scroll-mt-32" id="armazenamento">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    folder_open
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Armazenamento e organização
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Um repositório central estruturado para slides de aula, materiais de revisão, atividades avaliativas e registros internos da secretaria.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Estrutura de pastas padronizada por curso, turma e setor administrativo.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Suporte a PDFs, apresentações, planilhas e documentos editáveis com pré-visualização rápida.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Controle de permissões por perfil para proteger documentos sensíveis.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/60">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        account_tree
                      </span>
                      {' '}
                      <span className="font-title-md text-title-md text-on-surface">
                        Repositório Acadêmico
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm">
                      1.248 arquivos
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-outline-variant/50">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">
                          folder
                        </span>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Slides de Aula — Ensino Médio
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            34 pastas • Atualizado hoje
                          </p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                        chevron_right
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/60">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary">
                          description
                        </span>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Regimento_Interno_2025.pdf
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            2.4 MB • Secretaria Geral
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                        Aprovado
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/60">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">
                          assignment
                        </span>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Caderno_Revisao_Matematica.docx
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            1.8 MB • Coordenação Pedagógica
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                        Em Revisão
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="versionamento">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-outline-variant/60">
                    <span className="font-title-md text-title-md text-on-surface">
                      Histórico de Versões
                    </span>
                    {' '}
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Plano_Pedagogico_2025.pdf
                    </span>
                  </div>
                  <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant">
                    <div className="relative">
                      <span className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-secondary flex items-center justify-center ring-4 ring-surface-container-lowest">
                        <span className="w-2 h-2 rounded-full bg-on-secondary"></span>
                      </span>
                      <div className="flex items-center justify-between">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          v3.2 — Versão Atual
                        </span>
                        {' '}
                        <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                          Sincronizado
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Atualização do calendário de avaliações • Por Coordenação Matriz
                      </p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-surface-container-high border-2 border-primary flex items-center justify-center ring-4 ring-surface-container-lowest"></span>
                      <div className="flex items-center justify-between">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          v3.1
                        </span>
                        {' '}
                        <button className="font-label-sm text-label-sm text-primary hover:underline" type="button">
                          Restaurar
                        </button>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Revisão ortográfica e ajustes de carga horária
                      </p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-surface-container-high border-2 border-outline flex items-center justify-center ring-4 ring-surface-container-lowest"></span>
                      <div className="flex items-center justify-between">
                        <span className="font-label-lg text-label-lg text-on-surface-variant">
                          v3.0
                        </span>
                        {' '}
                        <button className="font-label-sm text-label-sm text-primary hover:underline" type="button">
                          Comparar
                        </button>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Publicação inicial do ano letivo
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    history
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Versionamento
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Histórico automático de versões, comparação entre alterações e restauração instantânea para garantir que nenhum conteúdo se perca.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Registro automático de data, hora e autor a cada novo envio.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Comparação clara entre versões para auditoria acadêmica e administrativa.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Rollback em um clique para restaurar qualquer versão anterior.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="tags-busca">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    sell
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Tags e busca
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Classifique arquivos com tags personalizadas por disciplina, ano letivo ou departamento e encontre qualquer documento em segundos.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Filtros combinados por disciplina, série, ano letivo e unidade.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Busca instantânea por título, palavra-chave ou código de documento.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Padronização de etiquetas pela Matriz para manter toda a rede organizada.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-primary bg-surface-container-lowest ring-2 ring-primary-fixed">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      search
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Calendário de provas 2025
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {' '}
                      Ano Letivo 2025
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                      Secretaria Acadêmica
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">
                      Ensino Fundamental II
                    </span>
                  </div>
                  <div className="pt-2 border-t border-outline-variant/60 space-y-2">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          picture_as_pdf
                        </span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface">
                          Calendario_Provas_1Sem_2025.pdf
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        v2.0
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          table_chart
                        </span>
                        {' '}
                        <span className="font-body-md text-body-md text-on-surface">
                          Escala_Aplicacao_Avaliacoes.xlsx
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        v1.4
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="matriz-polos">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                  <div className="flex flex-col items-center">
                    <div className="w-full max-w-xs p-4 rounded-xl bg-primary-container text-on-primary text-center shadow-sm">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <span className="material-symbols-outlined text-[20px]">
                          domain
                        </span>
                        {' '}
                        <span className="font-title-md text-title-md">
                          Matriz Central
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-primary-container">
                        Visão global e gestão de todas as unidades
                      </p>
                    </div>
                    <div className="w-0.5 h-6 bg-outline-variant"></div>
                    <div className="w-3/4 h-0.5 bg-outline-variant"></div>
                    <div className="grid grid-cols-3 gap-3 w-full pt-4">
                      <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-center">
                        <span className="material-symbols-outlined text-primary text-[20px] mb-1">
                          school
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Centro
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Dados isolados
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-center">
                        <span className="material-symbols-outlined text-primary text-[20px] mb-1">
                          school
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Sul
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Dados isolados
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant text-center">
                        <span className="material-symbols-outlined text-primary text-[20px] mb-1">
                          school
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Norte
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Dados isolados
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    corporate_fare
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Hierarquia Matriz e Polos
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  A Matriz gerencia e acompanha todos os Polos com visão unificada, enquanto cada Polo acessa exclusivamente os seus próprios documentos.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Isolamento total de dados entre unidades para conformidade e privacidade.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Seletor rápido de unidade no painel administrativo da Matriz.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Criação de novos Polos em poucos cliques conforme a rede cresce.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="compartilhamento">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    share
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Compartilhamento entre polos
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Distribua documentos oficiais, comunicados e modelos padrão da Matriz para polos específicos ou para toda a rede com apenas um clique.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Publicação em lote para todos os Polos ou seleção granular por unidade.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Sincronização automática quando a Matriz atualiza a versão oficial.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Confirmação de recebimento e leitura por unidade escolar.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-title-md text-title-md text-on-surface">
                      Distribuir Documento Oficial
                    </span>
                    {' '}
                    <span className="material-symbols-outlined text-secondary">
                      sync
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/60 flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      description
                    </span>
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Manual_Compliance_2025.pdf
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Origem: Matriz Central
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Destinos selecionados
                    </p>
                    <div className="flex items-center justify-between p-2.5 rounded-lg border border-outline-variant/60">
                      <span className="font-body-md text-body-md text-on-surface">
                        Todos os Polos (12 unidades)
                      </span>
                      {' '}
                      <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_box
                      </span>
                    </div>
                  </div>
                  <div className="pt-1 flex justify-end">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg">
                      <span className="material-symbols-outlined text-[18px]">
                        send
                      </span>
                      {' '}
                      Distribuir agora
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="api">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="bg-inverse-surface text-inverse-on-surface rounded-xl overflow-hidden shadow-md border border-outline/30">
                  <div className="flex items-center justify-between px-4 py-3 bg-on-surface/40 border-b border-outline/30">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-error"></span>
                      {' '}
                      <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim"></span>
                      {' '}
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary-fixed-dim"></span>
                      {' '}
                      <span className="ml-2 font-label-sm text-label-sm text-inverse-on-surface/80">
                        cURL • POST /v1/documents
                      </span>
                    </div>
                    <button className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-inverse-on-surface font-label-sm text-label-sm transition-colors" id="copy-api-btn" onClick={(e) => { w().copyApiCode(); }} type="button">
                      <span className="material-symbols-outlined text-[14px]">
                        content_copy
                      </span>
                      {' '}
                      <span id="copy-api-text">
                        Copiar
                      </span>
                    </button>
                  </div>
                  <pre className="p-4 text-[13px] leading-relaxed overflow-x-auto font-mono text-inverse-on-surface" id="api-code-block">
                    <code>
                      {"curl -X POST https://api.docvers.com.br/v1/documents \\\n  -H \"Authorization: Bearer SEU_TOKEN_DE_ACESSO\" \\\n  -H \"X-Client-Id: cli_98a7b6c5d4e3\" \\\n  -H \"X-Client-Secret: sec_12f3e4d5c6b7\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"title\": \"Boletim_Escolar_2025.pdf\",\n    \"polo_id\": \"polo_centro_01\",\n    \"tags\": [\"boletim\", \"2025\"]\n  }'"}
                    </code>
                  </pre>
                </div>
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    api
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Integração via API
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Conecte o DocVers ao seu sistema acadêmico (ERP/LMS) utilizando nossa API REST autenticada com
                  {' '}
                  <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-[13px]">
                    client_id
                  </code>
                  {' '}
                  e
                  {' '}
                  <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-[13px]">
                    client_secret
                  </code>
                  .
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Envio e consulta automatizada de documentos por unidade ou aluno.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Autenticação segura com credenciais exclusivas por instituição.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Documentação clara e respostas padronizadas em JSON.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section className="py-16 md:py-20 scroll-mt-32" id="suporte">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    support_agent
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Chamados e suporte
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Central de chamados integrada à plataforma com chat em tempo real e acompanhamento transparente de status para sua equipe.
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Abertura de chamados diretamente pelo painel da Matriz ou dos Polos.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Acompanhamento de status em tempo real: Aberto, Em andamento e Resolvido.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {' '}
                    <span className="font-body-md text-body-md text-on-surface">
                      Histórico completo de conversas e anexos para referência futura.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-outline-variant/60">
                    <span className="font-title-md text-title-md text-on-surface">
                      Chamados Recentes
                    </span>
                    {' '}
                    <span className="font-label-sm text-label-sm text-primary">
                      Atendimento em português
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-center justify-between">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        #408 — Permissão de upload no Polo Sul
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Última resposta há 12 min
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                      Em andamento
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-between">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        #405 — Dúvida sobre webhook da API
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Aberto hoje às 09:40
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      Aberto
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-between">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        #399 — Importação inicial de pastas
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Concluído ontem
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      Resolvido
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <section className="bg-surface-container-low py-16 md:py-20 border-t border-outline-variant/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-3">
                Como funciona
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Comece a operar com toda a sua rede de ensino em quatro passos simples.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative">
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-title-md text-title-md flex items-center justify-center mb-4">
                  1
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mb-2">
                  Contrate
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Escolha o plano ideal para o porte da sua instituição e quantidade de polos.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative">
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-title-md text-title-md flex items-center justify-center mb-4">
                  2
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mb-2">
                  Cadastre sua instituição
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Valide os dados da Matriz rapidamente utilizando o CNPJ da mantenedora.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative">
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-title-md text-title-md flex items-center justify-center mb-4">
                  3
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mb-2">
                  Crie seus polos
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Adicione suas unidades escolares e defina os responsáveis por cada polo.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative">
                <div className="w-9 h-9 rounded-full bg-secondary text-on-secondary font-title-md text-title-md flex items-center justify-center mb-4">
                  4
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mb-2">
                  Envie e organize documentos
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Estruture pastas, aplique tags e compartilhe arquivos com segurança.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-primary-container text-on-primary rounded-xl p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-md">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-headline-md text-headline-md text-on-primary">
                  Pronto para organizar os documentos da sua instituição?
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container">
                  Implante o DocVers na sua Matriz e conecte todos os seus Polos com segurança, versionamento e suporte especializado.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link href="/contratar" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-primary-fixed active:scale-[0.98] transition-all duration-150 shadow-sm" >
                  Contratar agora
                </Link>
                {' '}
                <Link href="/contato" className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-on-primary/40 text-on-primary font-label-lg text-label-lg hover:bg-on-primary/10 active:scale-[0.98] transition-all duration-150" >
                  Falar com a equipe
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
