'use client';

import Aviso from '@/components/Aviso';
import Link from 'next/link';
import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    document.addEventListener('DOMContentLoaded', () => {
      // Accordion toggle
      const faqToggles = document.querySelectorAll('.faq-toggle');
      faqToggles.forEach((toggle) => {
        toggle.addEventListener('click', () => {
          const item = toggle.closest('.faq-item');
          const content = item.querySelector('.faq-content');
          const icon = toggle.querySelector('.faq-icon');
          const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

          toggle.setAttribute('aria-expanded', !isExpanded);
          content.classList.toggle('hidden');
          icon.classList.toggle('rotate-180');
        });
      });

      // FAQ Search & Category Filter
      const searchInput = document.getElementById('faq-search');
      const chips = document.querySelectorAll('.faq-chip');
      const faqItems = document.querySelectorAll('.faq-item');
      const faqEmpty = document.getElementById('faq-empty');
      let activeCategory = 'Todos';

      function filterFaq() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        faqItems.forEach((item) => {
          const category = item.getAttribute('data-category');
          const text = item.textContent.toLowerCase();
          const matchesCategory = activeCategory === 'Todos' || category === activeCategory;
          const matchesQuery = query === '' || text.includes(query);

          if (matchesCategory && matchesQuery) {
            item.classList.remove('hidden');
            visibleCount++;
          } else {
            item.classList.add('hidden');
          }
        });

        if (visibleCount === 0) {
          faqEmpty.classList.remove('hidden');
        } else {
          faqEmpty.classList.add('hidden');
        }
      }

      searchInput.addEventListener('input', filterFaq);

      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          activeCategory = chip.getAttribute('data-category');
          chips.forEach((c) => {
            c.classList.remove('bg-primary-container', 'text-on-primary');
            c.classList.add('bg-surface-container-lowest', 'border', 'border-outline-variant', 'text-on-surface-variant');
          });
          chip.classList.remove('bg-surface-container-lowest', 'border', 'border-outline-variant', 'text-on-surface-variant');
          chip.classList.add('bg-primary-container', 'text-on-primary');
          filterFaq();
        });
      });

      // Contact Form Submission & Success State
      const contactForm = document.getElementById('contact-form');
      const formContainer = document.getElementById('contact-form-container');
      const successCard = document.getElementById('contact-success');
      const resetBtn = document.getElementById('reset-form-btn');

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formContainer.classList.add('hidden');
        successCard.classList.remove('hidden');
      });

      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        successCard.classList.add('hidden');
        formContainer.classList.remove('hidden');
      });
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <main className="flex-1">
        <section className="bg-surface-container-low py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md font-label-md mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {' '}
                Central de Ajuda &amp; Contato
              </span>
              <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface mb-4">
                Como podemos ajudar sua instituição?
              </h1>
              <p className="text-body-lg font-body-lg text-on-surface-variant">
                Encontre respostas rápidas sobre a plataforma ou fale diretamente com nossa equipe de atendimento.
              </p>
            </div>
          </div>
        </section>
        <section className="py-12 md:py-16 max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative mb-6">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                search
              </span>
              {' '}
              <input className="w-full h-12 pl-12 pr-4 rounded-xl bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="faq-search" placeholder="Buscar dúvidas por palavra-chave..." type="text" />
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-8" id="faq-chips">
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-primary-container text-on-primary transition-all duration-150" data-category="Todos" type="button">
                Todos
              </button>
              {' '}
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150" data-category="Primeiros passos" type="button">
                Primeiros passos
              </button>
              {' '}
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150" data-category="Conta e senha" type="button">
                Conta e senha
              </button>
              {' '}
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150" data-category="Planos e pagamentos" type="button">
                Planos e pagamentos
              </button>
              {' '}
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150 cursor-pointer" data-category="Polos" data-href="/cliente/polos" type="button">
                Polos
              </button>
              {' '}
              <button className="faq-chip px-4 py-2 rounded-full text-label-lg font-label-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-150" data-category="API" type="button">
                API
              </button>
            </div>
            <div className="space-y-3" id="faq-list">
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Primeiros passos">
                <button aria-expanded="true" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Como realizo o cadastro da minha instituição com CNPJ?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200 rotate-180">
                    expand_more
                  </span>
                </button>
                <div className="faq-content px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    O cadastro inicial é feito informando o CNPJ da instituição mantenedora (Matriz). Nossa plataforma consulta automaticamente os dados cadastrais básicos para agilizar a configuração. Após a validação do e-mail institucional do administrador, você já pode estruturar as pastas de documentos oficiais e convidar os coordenadores.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Conta e senha">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Esqueci minha senha de acesso. Como posso recuperá-la?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    Na tela de login, clique em "Esqueci minha senha" e informe seu e-mail institucional cadastrado. Enviaremos um link seguro de redefinição válido por 30 minutos. Caso não receba na caixa de entrada, verifique a pasta de spam ou solicite ao administrador da Matriz o reenvio do convite.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Planos e pagamentos">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Quais são as formas de cobrança para planos mensais e anuais?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    Oferecemos faturamento via boleto bancário, Pix ou cartão de crédito corporativo. No plano anual, sua instituição garante 15% de desconto sobre o valor mensal e pode optar pelo pagamento à vista ou parcelado, com emissão automática de Nota Fiscal de Serviço (NFS-e) para o CNPJ cadastrado.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Polos">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Como funciona a hierarquia entre Matriz e Polos na DocVers?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    A Matriz atua como o núcleo central de governança, podendo publicar documentos normativos, regimentos e modelos oficiais com sincronização automática para todos os Polos vinculados. Cada Polo possui seu próprio espaço isolado para documentos locais e permissões granulares por secretaria ou coordenação.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Polos">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Posso adicionar novos Polos após a contratação do plano?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    Sim. Novos Polos podem ser adicionados a qualquer momento diretamente no painel administrativo da Matriz. O valor proporcional é ajustado automaticamente na fatura seguinte, sem necessidade de interromper o uso da plataforma.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="API">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Como gero minhas credenciais da API REST (client_id e client_secret)?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    Administradores da Matriz podem acessar o menu
                    {' '}
                    <strong>
                      Configurações &gt; Integrações &amp; API
                    </strong>
                    {' '}
                    para gerar um novo par de chaves (
                    <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-body-sm">
                      client_id
                    </code>
                    {' '}
                    e
                    {' '}
                    <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-body-sm">
                      client_secret
                    </code>
                    ). Por segurança, o
                    {' '}
                    <code className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-mono text-body-sm">
                      client_secret
                    </code>
                    {' '}
                    é exibido apenas uma vez no momento da criação.
                  </p>
                </div>
              </div>
              <div className="faq-item bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm" data-category="Primeiros passos">
                <button aria-expanded="false" className="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-surface-container-low transition-colors" type="button">
                  <span className="text-title-md font-title-md text-on-surface">
                    Os documentos armazenados possuem controle de versão e trilha de auditoria?
                  </span>
                  {' '}
                  <span className="material-symbols-outlined text-on-surface-variant faq-icon transition-transform duration-200">
                    expand_more
                  </span>
                </button>
                <div className="faq-content hidden px-6 pb-5 pt-1 text-body-md font-body-md text-on-surface-variant">
                  <p>
                    Sim. Todo arquivo enviado gera automaticamente uma nova versão numerada, mantendo o histórico completo de alterações, data, hora e usuário responsável, garantindo conformidade total em auditorias educacionais.
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden text-center py-10 bg-surface-container-lowest border border-outline-variant rounded-xl mt-4" id="faq-empty">
              <span className="material-symbols-outlined text-on-surface-variant text-[36px] mb-2">
                search_off
              </span>
              <p className="text-title-md font-title-md text-on-surface">
                Nenhuma dúvida encontrada
              </p>
              <p className="text-body-md font-body-md text-on-surface-variant mt-1">
                Tente buscar por outro termo ou envie uma mensagem abaixo.
              </p>
            </div>
          </div>
        </section>
        <section className="pb-16 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
              <div id="contact-form-container">
                <h2 className="text-headline-md font-headline-md text-on-surface mb-6">
                  Envie uma mensagem
                </h2>
                <Aviso>O envio pelo formulário ainda não está disponível: a mensagem não será enviada.</Aviso>
<form className="space-y-5" id="contact-form">
<fieldset disabled className="space-y-5 disabled:opacity-60">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="nome">
                        Nome completo
                      </label>
                      {' '}
                      <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="nome" placeholder="Ex.: Maria Oliveira" required type="text" />
                    </div>
                    <div>
                      <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="email">
                        E-mail institucional
                      </label>
                      {' '}
                      <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="email" placeholder="contato@colegiohorizonte.edu.br" required type="email" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="instituicao">
                        Instituição
                      </label>
                      {' '}
                      <input className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="instituicao" placeholder="Ex.: Colégio Horizonte" required type="text" />
                    </div>
                    <div>
                      <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="assunto">
                        Assunto
                      </label>
                      {' '}
                      <select className="w-full h-10 px-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="assunto" required>
                        <option value="Dúvida comercial">
                          Dúvida comercial
                        </option>
                        <option value="Suporte técnico">
                          Suporte técnico
                        </option>
                        <option value="Planos e faturamento">
                          Planos e faturamento
                        </option>
                        <option value="Integração via API">
                          Integração via API
                        </option>
                        <option value="Outros">
                          Outros
                        </option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-label-lg font-label-lg text-on-surface mb-1.5" htmlFor="mensagem">
                      Mensagem
                    </label>
                    {' '}
                    <textarea className="w-full p-3.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed transition-all" id="mensagem" placeholder="Descreva como podemos ajudar sua instituição..." required rows={4} />
                  </div>
                  <div className="flex items-start gap-2.5">
                    <input className="mt-0.5 w-4 h-4 rounded border-outline text-primary-container focus:ring-primary-fixed" id="privacidade" required type="checkbox" />
                    {' '}
                    <label className="text-body-sm font-body-sm text-on-surface-variant" htmlFor="privacidade">
                      Li e concordo com a
                      {' '}
                      <Link href="/legal#privacidade" className="text-primary font-medium hover:underline" >
                        Política de Privacidade
                      </Link>
                      {' '}
                      da DocVers.
                    </label>
                  </div>
                  <div className="pt-2">
                    <button className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg font-label-lg hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary-fixed transition-all duration-150 active:scale-95" type="submit">
                      <span className="material-symbols-outlined text-[18px]">
                        send
                      </span>
                      {' '}
                      Enviar mensagem
                    </button>
                  </div>
                </fieldset>
</form>
              </div>
              <div className="hidden py-10 text-center" id="contact-success">
                <div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-[28px]">
                    check_circle
                  </span>
                </div>
                <h3 className="text-headline-sm font-headline-sm text-on-surface mb-2">
                  Mensagem enviada com sucesso!
                </h3>
                <p className="text-body-md font-body-md text-on-surface-variant max-w-md mx-auto mb-6">
                  Nossa equipe responderá em até 1 dia útil.
                </p>
                <button className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg font-label-lg hover:bg-surface-container transition-all duration-150" id="reset-form-btn" type="button">
                  Enviar outra mensagem
                </button>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                <h2 className="text-title-lg font-title-lg text-on-surface mb-5">
                  Canais de atendimento
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        mail
                      </span>
                    </span>
                    <div>
                      <p className="text-label-md font-label-md text-on-surface-variant">
                        E-mail
                      </p>
                      <a className="text-body-md font-body-md font-medium text-on-surface hover:text-primary transition-colors" href="mailto:contato@docvers.com.br">
                        contato@docvers.com.br
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        call
                      </span>
                    </span>
                    <div>
                      <p className="text-label-md font-label-md text-on-surface-variant">
                        Telefone
                      </p>
                      <a className="text-body-md font-body-md font-medium text-on-surface hover:text-primary transition-colors" href="tel:+551130004500">
                        (11) 3000-4500
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        schedule
                      </span>
                    </span>
                    <div>
                      <p className="text-label-md font-label-md text-on-surface-variant">
                        Horário de atendimento
                      </p>
                      <p className="text-body-md font-body-md text-on-surface">
                        Segunda a sexta, das 8h às 18h (Horário de Brasília)
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">
                    support_agent
                  </span>
                  <h3 className="text-title-md font-title-md text-on-surface">
                    Já é cliente?
                  </h3>
                </div>
                <p className="text-body-md font-body-md text-on-surface-variant mb-4">
                  Já é cliente? Entre para abrir um chamado.
                </p>
                <Link href="/entrar" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-primary text-label-lg font-label-lg hover:bg-primary-fixed transition-colors duration-150" >
                  Entrar na área do cliente
                  {' '}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
