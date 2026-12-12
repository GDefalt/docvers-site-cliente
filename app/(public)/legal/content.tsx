'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    function switchTab(tabName) {
      const tabs = ['termos', 'privacidade', 'cookies'];
      tabs.forEach((t) => {
        const btn = document.getElementById('tab-' + t);
        const panel = document.getElementById('panel-' + t);
        if (t === tabName) {
          btn.setAttribute('aria-selected', 'true');
          btn.classList.remove('border-transparent', 'text-on-surface-variant');
          btn.classList.add('border-primary', 'text-primary', 'font-semibold');
          panel.classList.remove('hidden');
        } else {
          btn.setAttribute('aria-selected', 'false');
          btn.classList.remove('border-primary', 'text-primary', 'font-semibold');
          btn.classList.add('border-transparent', 'text-on-surface-variant');
          panel.classList.add('hidden');
        }
      });
    }

    function dismissCookieBanner() {
      const banner = document.getElementById('cookie-banner');
      if (banner) {
        banner.style.opacity = '0';
        banner.style.transform = 'translateY(12px)';
        setTimeout(() => {
          banner.style.display = 'none';
        }, 200);
      }
    }`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1">
        <section className="bg-surface-container-low border-b border-outline-variant py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-label-md font-label-md mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {' '}
                Transparência &amp; Conformidade
              </span>
              <h1 className="text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg text-on-surface mb-4">
                Documentos Legais
              </h1>
              <p className="text-body-lg font-body-lg text-on-surface-variant">
                Consulte os termos que regem o uso da plataforma DocVers, nossa política de privacidade alinhada à LGPD e o uso de cookies.
              </p>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest border-b border-outline-variant sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div aria-label="Documentos legais" className="flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar" role="tablist">
              <button aria-controls="panel-termos" aria-selected="true" className="py-4 border-b-2 border-primary text-primary text-label-lg font-label-lg font-semibold whitespace-nowrap transition-colors duration-150" id="tab-termos" onClick={(e) => { w().switchTab('termos'); }} role="tab">
                Termos de uso
              </button>
              {' '}
              <button aria-controls="panel-privacidade" aria-selected="false" className="py-4 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface text-label-lg font-label-lg whitespace-nowrap transition-colors duration-150" id="tab-privacidade" onClick={(e) => { w().switchTab('privacidade'); }} role="tab">
                Política de privacidade (LGPD)
              </button>
              {' '}
              <button aria-controls="panel-cookies" aria-selected="false" className="py-4 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface text-label-lg font-label-lg whitespace-nowrap transition-colors duration-150" id="tab-cookies" onClick={(e) => { w().switchTab('cookies'); }} role="tab">
                Política de cookies
              </button>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-6 py-10 md:py-14">
          <div aria-labelledby="tab-termos" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start" id="panel-termos" role="tabpanel">
            <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-10 shadow-sm space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline-variant">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant text-label-md font-label-md">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    verified
                  </span>
                  {' '}
                  Última atualização: 15/03/2025
                </span>
                {' '}
                <span className="text-body-sm font-body-sm text-on-surface-variant">
                  Versão 2.4 — Vigente
                </span>
              </div>
              <section className="scroll-mt-36 space-y-3" id="secao-1">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  1. Aceitação dos Termos
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Estes Termos de Uso regulam o acesso e a utilização da plataforma SaaS
                  {' '}
                  <strong>
                    DocVers
                  </strong>
                  , desenvolvida e operada por DocVers Tecnologia Educacional Ltda., inscrita no CNPJ sob o nº 42.819.304/0001-12, doravante denominada simplesmente "DocVers".
                </p>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Ao criar uma conta institucional, cadastrar uma unidade Matriz ou Polo, ou utilizar quaisquer funcionalidades de armazenamento e versionamento documental, a instituição contratante e seus usuários autorizados declaram ter lido, compreendido e aceito integralmente as condições aqui estabelecidas.
                </p>
              </section>
              <section className="scroll-mt-36 space-y-3" id="secao-2">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  2. Cadastro e Hierarquia Matriz/Polo
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  O acesso à plataforma é estruturado a partir de uma conta principal vinculada ao CNPJ da instituição mantenedora ou unidade
                  {' '}
                  <strong>
                    Matriz
                  </strong>
                  . A Matriz detém autonomia administrativa para criar, gerenciar, suspender ou remover subunidades denominadas
                  {' '}
                  <strong>
                    Polos
                  </strong>
                  , bem como definir permissões granulares para diretores, coordenadores acadêmicos e secretarias.
                </p>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  A instituição é integralmente responsável pela veracidade dos dados cadastrais informados, pela guarda das credenciais de acesso de seus colaboradores e por todas as ações registradas nos logs de auditoria sob sua estrutura Matriz/Polo.
                </p>
              </section>
              <section className="scroll-mt-36 space-y-3" id="secao-3">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  3. Armazenamento e Versionamento
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  A DocVers oferece infraestrutura em nuvem com criptografia em repouso e em trânsito para guarda de documentos oficiais escolares, regimentos internos, atas, projetos pedagógicos e registros regulatórios. Cada alteração ou substituição de arquivo gera automaticamente uma nova versão rastreável, preservando o histórico anterior com data, hora e identificação do usuário responsável.
                </p>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Embora a DocVers mantenha rotinas automatizadas de backup e alta disponibilidade, recomenda-se que a instituição mantenha cópias de segurança próprias de documentos considerados críticos para fiscalizações presenciais.
                </p>
              </section>
              <section className="scroll-mt-36 space-y-3" id="secao-4">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  4. Planos, Cobrança e Cancelamento
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Os serviços são disponibilizados mediante assinatura mensal ou anual, de acordo com o plano contratado e o número de Polos ativos e capacidade de armazenamento selecionados. O faturamento ocorre via boleto bancário, Pix ou cartão de crédito corporativo, com emissão de Nota Fiscal de Serviços Eletrônica (NFS-e) para o CNPJ da Matriz.
                </p>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  O cancelamento pode ser solicitado a qualquer momento pelo administrador da Matriz diretamente no painel financeiro, sem multa rescisória para planos mensais, garantindo-se o prazo de 30 (trinta) dias após o encerramento do ciclo para exportação integral dos documentos armazenados.
                </p>
              </section>
              <section className="scroll-mt-36 space-y-3" id="secao-5">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  5. Propriedade Intelectual
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Todo o código-fonte, interface, marca, logotipos, fluxos de versionamento e documentação técnica da plataforma DocVers são de propriedade exclusiva da DocVers Tecnologia Educacional Ltda. Por outro lado, todos os documentos, arquivos, metadados e conteúdos inseridos pela instituição permanecem sob titularidade exclusiva da respectiva escola ou rede de ensino.
                </p>
              </section>
              <section className="scroll-mt-36 space-y-3" id="secao-6">
                <h2 className="text-headline-sm font-headline-sm text-on-surface">
                  6. Disposições Gerais
                </h2>
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Estes Termos poderão ser atualizados periodicamente para refletir melhorias na plataforma ou adequações regulatórias. Alterações relevantes serão comunicadas com antecedência mínima de 15 (quinze) dias por e-mail ao administrador da Matriz. Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias oriundas deste instrumento.
                </p>
              </section>
            </article>
          </div>
          <div aria-labelledby="tab-privacidade" className="hidden" id="panel-privacidade" role="tabpanel">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-10 shadow-sm max-w-4xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline-variant">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant text-label-md font-label-md">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    shield_lock
                  </span>
                  {' '}
                  Última atualização: 15/03/2025
                </span>
                {' '}
                <span className="text-body-sm font-body-sm text-on-surface-variant">
                  Lei nº 13.709/2018 (LGPD)
                </span>
              </div>
              <h2 className="text-headline-sm font-headline-sm text-on-surface">
                Política de Privacidade e Proteção de Dados
              </h2>
              <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                A DocVers atua em estrita conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018). Tratamos os dados pessoais de gestores, colaboradores da Matriz e dos Polos exclusivamente para autenticação, controle de acesso, auditoria de versionamento documental e faturamento.
              </p>
              <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                Para exercer direitos de confirmação, acesso, correção ou eliminação de dados pessoais, entre em contato com nosso Encarregado pelo Tratamento de Dados Pessoais (DPO) através do canal institucional de privacidade.
              </p>
            </div>
          </div>
          <div aria-labelledby="tab-cookies" className="hidden" id="panel-cookies" role="tabpanel">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-10 shadow-sm max-w-4xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline-variant">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant text-label-md font-label-md">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    cookie
                  </span>
                  {' '}
                  Última atualização: 15/03/2025
                </span>
              </div>
              <h2 className="text-headline-sm font-headline-sm text-on-surface">
                Política de Cookies
              </h2>
              <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                Utilizamos cookies estritamente necessários para manter sua sessão autenticada com segurança entre a Matriz e os Polos, além de cookies analíticos opcionais para compreender como as instituições navegam pela plataforma e aprimorar a experiência de uso.
              </p>
            </div>
          </div>
        </section>
      </main>
      <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-xl z-50 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg p-5 transition-all duration-200" id="cookie-banner">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-[20px]">
              cookie
            </span>
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-title-md font-title-md text-on-surface">
                Uso de cookies na DocVers
              </h3>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                Utilizamos cookies essenciais para o funcionamento seguro da plataforma e cookies opcionais para melhorar sua experiência de navegação.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button className="text-label-md font-label-md text-primary hover:text-primary-container underline underline-offset-2" onClick={(e) => { w().switchTab('cookies'); w().dismissCookieBanner(); }} type="button">
                Preferências de cookies
              </button>
              <div className="flex items-center gap-2">
                <button className="px-3.5 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface text-label-md font-label-md transition-colors" onClick={(e) => { w().dismissCookieBanner(); }} type="button">
                  Recusar opcionais
                </button>
                {' '}
                <button className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-label-md font-label-md transition-colors shadow-sm" onClick={(e) => { w().dismissCookieBanner(); }} type="button">
                  Aceitar todos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
