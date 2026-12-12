'use client';

import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    // Billing toggle (Mensal / Anual)
    const btnMensal = document.getElementById('btn-mensal');
    const btnAnual = document.getElementById('btn-anual');
    const priceValues = document.querySelectorAll('.price-value');

    if (btnMensal && btnAnual) {
      btnMensal.addEventListener('click', () => {
        btnMensal.classList.add('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
        btnMensal.classList.remove('text-on-surface-variant');
        btnAnual.classList.remove('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
        btnAnual.classList.add('text-on-surface-variant');
        priceValues.forEach(el => el.textContent = el.dataset.mensal);
      });

      btnAnual.addEventListener('click', () => {
        btnAnual.classList.add('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
        btnAnual.classList.remove('text-on-surface-variant');
        btnMensal.classList.remove('bg-surface-container-lowest', 'text-primary', 'shadow-sm');
        btnMensal.classList.add('text-on-surface-variant');
        priceValues.forEach(el => el.textContent = el.dataset.anual);
      });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-toggle').forEach(button => {
      button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector('.material-symbols-outlined');
        const isOpen = !content.classList.contains('hidden');

        document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
        document.querySelectorAll('.faq-toggle .material-symbols-outlined').forEach(i => i.classList.remove('rotate-180'));

        if (!isOpen) {
          content.classList.remove('hidden');
          icon.classList.add('rotate-180');
        }
      });
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main>
        <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container text-primary text-label-md font-label-md">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  {' '}
                  Plataforma SaaS para Instituições de Ensino
                </div>
                <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                  Toda a documentação da sua instituição em um só lugar
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  Armazene documentos acadêmicos e administrativos com segurança, acompanhe o histórico completo de versões e organize permissões entre a Matriz e seus Polos de ensino.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link href="/contratar" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-150 active:scale-[0.98] shadow-sm" >
                    Contratar agora
                    {' '}
                    <span className="material-symbols-outlined text-[18px]" data-icon="arrow_forward">
                      arrow_forward
                    </span>
                  </Link>
                  {' '}
                  <Link href="/servicos" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors duration-150" >
                    Conhecer os serviços
                  </Link>
                </div>
                <div className="pt-4 flex flex-wrap items-center gap-6 text-body-sm font-body-sm text-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="verified_user">
                      verified_user
                    </span>
                    {' '}
                    Cadastro rápido por CNPJ
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="history">
                      history
                    </span>
                    {' '}
                    Versionamento automático
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="api">
                      api
                    </span>
                    {' '}
                    API REST dedicada
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="relative rounded-xl bg-surface-container-lowest border border-outline-variant p-3 shadow-sm">
                  <img alt="" className="w-full h-auto rounded-lg object-cover aspect-[4/3]" data-alt="Clean flat vector-style SaaS product illustration for an educational document management platform. Shows organized indigo folders, versioned academic documents with v1.2 and v2.0 badges, and connected minimalist school buildings representing a central Matriz linked to multiple regional Polos. High-key light-mode aesthetic on a crisp white and soft slate-indigo background, using deep indigo, teal accents, and clean 1.5px geometric line work. No people or stock photography." data-fallback="/assets/img/ilustracao.svg" loading="lazy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5s2Q0mFyXfQNh6qp5dzWoNEcXS-r3t1_gdbLUQwjGYMyVNpHmCpsiIQ1aAq1o2Vw6Md6xebBvihM4TbxVAi4XjWUEyoWfHywhaT1PgorByg2XYn6De5Qvpn0Cnn_vb7vTbznneOyKxx38hV_eAGsbjHVd5dW81Sj35ejKrs_2ALy1-djupQEqaUi-LKjTbDIhk-02QBoo67_T6V-3yp2uVWgNRMQAzD71Z622" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-12 md:py-16 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:border-primary-fixed-dim transition-colors">
                <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-5">
                  <span className="material-symbols-outlined text-[24px]" data-icon="folder_open">
                    folder_open
                  </span>
                </div>
                <h2 className="font-title-lg text-title-lg text-on-surface mb-2">
                  Organização
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Centralize slides de aula, materiais de revisão, atividades e registros internos com tags e busca rápida.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:border-primary-fixed-dim transition-colors">
                <div className="w-11 h-11 rounded-lg bg-secondary-container/40 flex items-center justify-center text-secondary mb-5">
                  <span className="material-symbols-outlined text-[24px]" data-icon="history">
                    history
                  </span>
                </div>
                <h2 className="font-title-lg text-title-lg text-on-surface mb-2">
                  Versionamento
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Histórico completo de versões com rastreabilidade, comparação e restauração segura.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:border-primary-fixed-dim transition-colors">
                <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-5">
                  <span className="material-symbols-outlined text-[24px]" data-icon="webhook">
                    webhook
                  </span>
                </div>
                <h2 className="font-title-lg text-title-lg text-on-surface mb-2">
                  Integração via API
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  API REST dedicada com client_id e client_secret para conectar seu sistema acadêmico.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                Como funciona
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface mt-2">
                Estrutura pensada para a realidade de redes de ensino
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex gap-4 items-start bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-title-md text-title-md shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Cadastre sua Matriz pelo CNPJ
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Crie o ambiente principal da sua instituição em poucos minutos utilizando o CNPJ da unidade mantenedora.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-title-md text-title-md shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Crie e conecte seus Polos
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Adicione unidades regionais ou campi vinculados à Matriz, definindo níveis de acesso e visibilidade.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-title-md text-title-md shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Organize, versione e compartilhe documentos
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Publique materiais oficiais com controle de versão e distribua automaticamente para os Polos autorizados.
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 md:p-8">
                  <div className="flex flex-col items-center">
                    <div className="w-full max-w-xs bg-surface-container-lowest border-2 border-primary-container rounded-xl p-4 shadow-sm flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[22px]" data-icon="domain">
                          domain
                        </span>
                      </div>
                      <div>
                        <span className="font-label-sm text-label-sm text-primary">
                          MATRIZ
                        </span>
                        <p className="font-title-md text-title-md text-on-surface">
                          Unidade Central
                        </p>
                      </div>
                    </div>
                    <div className="w-0.5 h-6 bg-outline-variant"></div>
                    <div className="w-3/4 h-0.5 bg-outline-variant"></div>
                    <div className="w-3/4 flex justify-between">
                      <div className="w-0.5 h-6 bg-outline-variant"></div>
                      <div className="w-0.5 h-6 bg-outline-variant"></div>
                      <div className="w-0.5 h-6 bg-outline-variant"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 w-full">
                      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-center shadow-sm">
                        <span className="material-symbols-outlined text-[20px] text-secondary mb-1" data-icon="apartment">
                          apartment
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Norte
                        </p>
                      </div>
                      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-center shadow-sm">
                        <span className="material-symbols-outlined text-[20px] text-secondary mb-1" data-icon="apartment">
                          apartment
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Sul
                        </p>
                      </div>
                      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-center shadow-sm">
                        <span className="material-symbols-outlined text-[20px] text-secondary mb-1" data-icon="apartment">
                          apartment
                        </span>
                        <p className="font-label-md text-label-md text-on-surface">
                          Polo Centro
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 bg-surface-container-low" id="servicos">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div className="max-w-2xl">
                <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                  Serviços
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-2">
                  Recursos completos para governança documental
                </h2>
              </div>
              <Link href="/servicos" className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:underline" >
                Ver todos os serviços
                {' '}
                <span className="material-symbols-outlined text-[18px]" data-icon="arrow_forward">
                  arrow_forward
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="cloud_done">
                    cloud_done
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    Armazenamento Central
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Repositório único e criptografado para PDFs, apresentações, planilhas e documentos oficiais.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="manage_history">
                    manage_history
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    Histórico de Versões
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Registro cronológico de alterações com autor, data e restauração instantânea de versões anteriores.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="sell">
                    sell
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    Gestão de Tags
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Classifique arquivos por disciplina, ano letivo, departamento ou tipo de documento para busca imediata.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="share">
                    share
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    Compartilhamento entre Unidades
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Distribua comunicados, ementas e regimentos da Matriz para todos os Polos com um clique.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="account_tree">
                    account_tree
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    Hierarquia Matriz e Polos
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Controle granular de permissões separando documentos globais da rede e arquivos locais de cada Polo.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="material-symbols-outlined text-[26px] text-primary mb-4" data-icon="terminal">
                    terminal
                  </span>
                  <h3 className="font-title-md text-title-md text-on-surface mb-2">
                    API REST &amp; Webhooks
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    Integre o DocVers ao seu ERP ou AVA usando credenciais seguras e notificações em tempo real.
                  </p>
                </div>
                <Link href="/servicos" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:underline" >
                  Saiba mais
                  {' '}
                  <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24" id="planos">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                Planos
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface mt-2">
                Planos flexíveis para o tamanho da sua instituição
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Escolha entre cobrança mensal ou anual com desconto para redes de ensino.
              </p>
              <div className="inline-flex items-center gap-2 mt-6 p-1 rounded-lg bg-surface-container-low border border-outline-variant">
                <button className="px-4 py-1.5 rounded-md font-label-lg text-label-lg bg-surface-container-lowest text-primary shadow-sm transition-all" id="btn-mensal" type="button">
                  Mensal
                </button>
                {' '}
                <button className="px-4 py-1.5 rounded-md font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all" id="btn-anual" type="button">
                  Anual (-20%)
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Polo Único
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Ideal para escolas independentes.
                  </p>
                  <div className="my-6">
                    <span className="font-headline-lg text-headline-lg text-on-surface price-value" data-anual="R$ 159" data-mensal="R$ 199">
                      R$ 199
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant mb-8">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      1 Matriz (sem Polos adicionais)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      50 GB de armazenamento
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      Histórico de até 10 versões/arquivo
                    </li>
                  </ul>
                </div>
                <Link href="/planos" className="w-full text-center py-2.5 rounded-lg border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors" >
                  Ver detalhes do plano
                </Link>
              </div>
              <div className="bg-surface-container-lowest border-2 border-primary-container rounded-xl p-6 flex flex-col justify-between shadow-md relative">
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                  Mais popular
                </span>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Institucional
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Para instituições com múltiplos campi.
                  </p>
                  <div className="my-6">
                    <span className="font-headline-lg text-headline-lg text-on-surface price-value" data-anual="R$ 359" data-mensal="R$ 449">
                      R$ 449
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant mb-8">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      1 Matriz + até 10 Polos
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      250 GB de armazenamento
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      Versionamento ilimitado + API REST
                    </li>
                  </ul>
                </div>
                <Link href="/contratar" className="w-full text-center py-2.5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors" >
                  Contratar Institucional
                </Link>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Rede Matriz
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Para grandes redes e grupos educacionais.
                  </p>
                  <div className="my-6">
                    <span className="font-headline-lg text-headline-lg text-on-surface price-value" data-anual="R$ 719" data-mensal="R$ 899">
                      R$ 899
                    </span>
                    {' '}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      /mês
                    </span>
                  </div>
                  <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant mb-8">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      Polos ilimitados vinculados à Matriz
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      1 TB de armazenamento dedicado
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="check">
                        check
                      </span>
                      {' '}
                      API REST, Webhooks e suporte prioritário
                    </li>
                  </ul>
                </div>
                <Link href="/planos" className="w-full text-center py-2.5 rounded-lg border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-colors" >
                  Ver detalhes do plano
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24 bg-surface-container-low">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                Dúvidas frequentes
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface mt-2">
                Perguntas comuns sobre o DocVers
              </h2>
            </div>
            <div className="space-y-3" id="faq-list">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <button className="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-title-md text-title-md text-on-surface hover:bg-surface-container-low/50 transition-colors" type="button">
                  <span>
                    Como funciona o cadastro da instituição pelo CNPJ?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200" data-icon="expand_more">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-4 font-body-md text-body-md text-on-surface-variant">
                  Ao contratar um plano, você informa o CNPJ da mantenedora para criar a unidade Matriz. Os dados básicos são validados automaticamente, liberando o painel administrativo em minutos.
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <button className="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-title-md text-title-md text-on-surface hover:bg-surface-container-low/50 transition-colors" type="button">
                  <span>
                    Qual a diferença de visibilidade entre Matriz e Polos?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200" data-icon="expand_more">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-4 font-body-md text-body-md text-on-surface-variant">
                  A Matriz possui visão global de todos os documentos e pode publicar arquivos compartilhados para toda a rede. Cada Polo visualiza apenas os documentos globais autorizados pela Matriz e seus próprios arquivos locais.
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <button className="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-title-md text-title-md text-on-surface hover:bg-surface-container-low/50 transition-colors" type="button">
                  <span>
                    Como funciona o versionamento de documentos?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200" data-icon="expand_more">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-4 font-body-md text-body-md text-on-surface-variant">
                  Sempre que um arquivo é atualizado, o DocVers cria uma nova versão numerada (v1.0, v1.1, v2.0) mantendo o histórico completo de quem alterou, data e hora, permitindo restaurar qualquer versão anterior com segurança.
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <button className="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-title-md text-title-md text-on-surface hover:bg-surface-container-low/50 transition-colors" type="button">
                  <span>
                    É possível integrar o DocVers ao nosso sistema acadêmico via API?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200" data-icon="expand_more">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-4 font-body-md text-body-md text-on-surface-variant">
                  Sim. Os planos Institucional e Rede Matriz oferecem API REST dedicada com autenticação via client_id e client_secret, além de webhooks para sincronização automática com seu ERP ou AVA.
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
                <button className="faq-toggle w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-title-md text-title-md text-on-surface hover:bg-surface-container-low/50 transition-colors" type="button">
                  <span>
                    Posso alternar entre planos mensais e anuais?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200" data-icon="expand_more">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-4 font-body-md text-body-md text-on-surface-variant">
                  Sim. Você pode fazer upgrade de plano ou migrar da cobrança mensal para a anual a qualquer momento diretamente nas configurações de assinatura da Matriz.
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-20" id="contato">
          <div className="max-w-7xl mx-auto px-6">
            <div className="rounded-xl bg-primary-container text-on-primary p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-md">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-headline-md text-headline-md text-on-primary">
                  Comece a organizar a documentação da sua instituição hoje mesmo
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container">
                  Centralize arquivos, controle versões e conecte sua Matriz aos Polos com segurança e previsibilidade.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
                <Link href="/contratar" className="px-6 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg text-center hover:bg-surface-container-low transition-colors" >
                  Contratar agora
                </Link>
                {' '}
                <Link href="/contato" className="px-6 py-3 rounded-lg border border-on-primary-container/50 text-on-primary font-label-lg text-label-lg text-center hover:bg-primary transition-colors" >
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
