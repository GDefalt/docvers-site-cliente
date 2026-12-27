'use client';

import { usePageScript } from '@/lib/usePageScript';

const w = () => window as any;

const SCRIPT = `    // Interactive 5-star rating logic
    const starBtns = document.querySelectorAll('.star-btn');
    const ratingLabel = document.getElementById('rating-label');
    const submitBtn = document.getElementById('submit-rating-btn');
    const formView = document.getElementById('rating-form-view');
    const successView = document.getElementById('rating-success-view');
    const reopenBtn = document.getElementById('reopen-btn');

    const labels = {
      1: 'Muito insatisfeito (1/5)',
      2: 'Insatisfeito (2/5)',
      3: 'Regular (3/5)',
      4: 'Bom (4/5)',
      5: 'Excelente (5/5)'
    };

    let selectedRating = 5;

    function updateStars(rating) {
      starBtns.forEach((btn) => {
        const val = Number(btn.dataset.star);
        const icon = btn.querySelector('.material-symbols-outlined');
        if (val <= rating) {
          icon.classList.add('text-tertiary-container', 'star-filled');
          icon.classList.remove('text-outline-variant');
        } else {
          icon.classList.remove('text-tertiary-container', 'star-filled');
          icon.classList.add('text-outline-variant');
        }
      });
      ratingLabel.textContent = labels[rating];
    }

    starBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRating = Number(btn.dataset.star);
        updateStars(selectedRating);
      });
      btn.addEventListener('mouseenter', () => {
        updateStars(Number(btn.dataset.star));
      });
      btn.addEventListener('mouseleave', () => {
        updateStars(selectedRating);
      });
    });

    submitBtn.addEventListener('click', () => {
      formView.classList.add('hidden');
      successView.classList.remove('hidden');
    });

    reopenBtn.addEventListener('click', () => {
      reopenBtn.innerHTML = '<span class="material-symbols-outlined text-[18px]">check</span><span>Solicitação de reabertura enviada</span>';
      reopenBtn.disabled = true;
      reopenBtn.classList.add('opacity-75', 'cursor-not-allowed');
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; vertical-align: middle; } .star-filled { font-variation-settings: 'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24; }`}</style>
      <div className="dv-toolbar flex shrink-0 items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-lowest px-4 py-3 lg:px-6">
        <h1 className="font-headline-sm text-headline-sm text-on-surface">
          Chamados
        </h1>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors shadow-sm cursor-pointer" data-href="/estados/chamados--novo" type="button">
            <span className="material-symbols-outlined text-[18px]">
              add
            </span>
            {' '}
            <span>
              Novo Chamado
            </span>
          </button>
        </div>
      </div>
      <div className="flex h-screen overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            <section className="w-full md:w-80 lg:w-96 bg-surface-container-lowest border-b md:border-b-0 md:border-r border-outline-variant flex flex-col shrink-0 max-h-72 md:max-h-none">
              <div className="p-4 border-b border-outline-variant space-y-3">
                <div className="relative">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
                    search
                  </span>
                  {' '}
                  <input className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" placeholder="Buscar por #ID ou assunto..." type="text" />
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-surface-container-low">
                  <button className="tab-btn py-1.5 px-2 rounded-md font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors" data-tab="abertos" type="button">
                    Abertos (2)
                  </button>
                  {' '}
                  <button className="tab-btn py-1.5 px-2 rounded-md font-label-md text-label-md bg-surface-container-lowest text-primary shadow-sm transition-colors" data-tab="resolvidos" type="button">
                    Resolvidos (4)
                  </button>
                  {' '}
                  <button className="tab-btn py-1.5 px-2 rounded-md font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors" data-tab="todos" type="button">
                    Todos
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-outline-variant">
                <button className="w-full text-left p-4 bg-primary-fixed/40 border-l-4 border-primary-container transition-colors cursor-pointer" data-href="/cliente/chamados" type="button">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label-md text-label-md text-primary font-semibold">
                      #CH-1035
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Resolvido
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface line-clamp-1 mb-1">
                    Ajuste de cota de armazenamento
                  </p>
                  <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                    <span>
                      Infraestrutura &amp; Cota
                    </span>
                    {' '}
                    <span>
                      Há 2 horas
                    </span>
                  </div>
                </button>
                <button className="w-full text-left p-4 hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/cliente/chamados" type="button">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      #CH-1028
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Resolvido
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface line-clamp-1 mb-1">
                    Permissão de acesso — Polo Campinas
                  </p>
                  <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                    <span>
                      Acessos &amp; Perfis
                    </span>
                    {' '}
                    <span>
                      Ontem
                    </span>
                  </div>
                </button>
                <button className="w-full text-left p-4 hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/cliente/chamados" type="button">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      #CH-1019
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Resolvido
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface line-clamp-1 mb-1">
                    Exportação em lote de históricos 2024
                  </p>
                  <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                    <span>
                      Documentos
                    </span>
                    {' '}
                    <span>
                      12 mai
                    </span>
                  </div>
                </button>
                <button className="w-full text-left p-4 hover:bg-surface-container-low transition-colors cursor-pointer" data-href="/cliente/chamados" type="button">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      #CH-1004
                    </span>
                    {' '}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {' '}
                      Resolvido
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface line-clamp-1 mb-1">
                    Configuração de carimbo digital MEC
                  </p>
                  <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
                    <span>
                      Conformidade
                    </span>
                    {' '}
                    <span>
                      04 mai
                    </span>
                  </div>
                </button>
              </div>
            </section>
            <main className="flex-1 flex flex-col bg-background overflow-y-auto">
              <div className="max-w-4xl w-full mx-auto p-4 lg:p-6 space-y-6">
                <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 lg:p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-label-lg text-label-lg text-primary font-semibold">
                          #CH-1035
                        </span>
                        {' '}
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                          {' '}
                          Resolvido
                        </span>
                        {' '}
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">
                          <span className="material-symbols-outlined text-[14px]">
                            storage
                          </span>
                          {' '}
                          Infraestrutura &amp; Cota
                        </span>
                      </div>
                      <h2 className="font-headline-md text-headline-md text-on-surface">
                        Ajuste de cota de armazenamento
                      </h2>
                    </div>
                    <button className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface border border-outline-variant font-label-lg text-label-lg transition-colors shrink-0" id="reopen-btn" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        replay
                      </span>
                      {' '}
                      <span>
                        Reabrir
                      </span>
                    </button>
                  </div>
                  <div className="mt-5 pt-4 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        flag
                      </span>
                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Prioridade
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface">
                          Média
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        support_agent
                      </span>
                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Responsável
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface">
                          Lucas Mendes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        calendar_today
                      </span>
                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Aberto em
                        </p>
                        <p className="font-label-lg text-label-lg text-on-surface">
                          14/05/2025 às 09:42
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-label-md text-label-md font-semibold">
                          MC
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Mariana Costa
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Matriz São Paulo • Solicitante
                          </p>
                        </div>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        14/05/2025 • 09:42
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                      Olá, equipe! Estamos realizando a digitalização do acervo histórico de 2018 a 2023 da Matriz São Paulo e atingimos 92% da nossa cota atual de 500 GB. Gostaria de solicitar a ampliação para 1 TB conforme nosso plano institucional, para evitar interrupções no upload dos prontuários.
                    </p>
                  </div>
                  <div className="bg-surface-container-lowest rounded-xl border border-secondary/40 p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-md text-label-md font-semibold">
                          LM
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-label-lg text-label-lg text-on-surface">
                              Lucas Mendes
                            </p>
                            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                              Suporte DocVers
                            </span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Especialista de Infraestrutura
                          </p>
                        </div>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        14/05/2025 • 11:18
                      </span>
                    </div>
                    <div className="space-y-3 font-body-md text-body-md text-on-surface leading-relaxed">
                      <p>
                        Olá, Mariana! Tudo bem?
                      </p>
                      <p>
                        Realizamos o ajuste da cota de armazenamento da
                        {' '}
                        <strong>
                          Matriz São Paulo
                        </strong>
                        {' '}
                        de 500 GB para
                        {' '}
                        <strong>
                          1 TB
                        </strong>
                        , conforme solicitado. A alteração já está ativa em todos os polos vinculados e o painel de uso foi atualizado automaticamente.
                      </p>
                      <p>
                        Caso precise de qualquer apoio adicional durante a importação do acervo, estamos à disposição. Estou marcando este chamado como resolvido.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm" id="rating-card">
                  <div className="space-y-4" id="rating-form-view">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[22px]">
                          task_alt
                        </span>
                      </div>
                      <div>
                        <h3 className="font-title-md text-title-md text-on-surface">
                          Este chamado foi resolvido. Como você avalia o atendimento?
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          Sua opinião nos ajuda a melhorar continuamente o suporte do DocVers.
                        </p>
                      </div>
                    </div>
                    <div aria-label="Avaliação de 1 a 5 estrelas" className="flex items-center gap-2 pt-1" role="radiogroup">
                      <button aria-label="1 estrela" className="star-btn p-1 rounded-lg hover:bg-surface-container-low transition-transform active:scale-95" data-star="1" type="button">
                        <span className="material-symbols-outlined text-[32px] text-tertiary-container star-filled">
                          star
                        </span>
                      </button>
                      {' '}
                      <button aria-label="2 estrelas" className="star-btn p-1 rounded-lg hover:bg-surface-container-low transition-transform active:scale-95" data-star="2" type="button">
                        <span className="material-symbols-outlined text-[32px] text-tertiary-container star-filled">
                          star
                        </span>
                      </button>
                      {' '}
                      <button aria-label="3 estrelas" className="star-btn p-1 rounded-lg hover:bg-surface-container-low transition-transform active:scale-95" data-star="3" type="button">
                        <span className="material-symbols-outlined text-[32px] text-tertiary-container star-filled">
                          star
                        </span>
                      </button>
                      {' '}
                      <button aria-label="4 estrelas" className="star-btn p-1 rounded-lg hover:bg-surface-container-low transition-transform active:scale-95" data-star="4" type="button">
                        <span className="material-symbols-outlined text-[32px] text-tertiary-container star-filled">
                          star
                        </span>
                      </button>
                      {' '}
                      <button aria-label="5 estrelas" className="star-btn p-1 rounded-lg hover:bg-surface-container-low transition-transform active:scale-95" data-star="5" type="button">
                        <span className="material-symbols-outlined text-[32px] text-tertiary-container star-filled">
                          star
                        </span>
                      </button>
                      {' '}
                      <span className="ml-2 font-label-lg text-label-lg text-on-surface" id="rating-label">
                        Excelente (5/5)
                      </span>
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="rating-comment">
                        Comentário opcional
                      </label>
                      {' '}
                      <textarea className="w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-fixed" id="rating-comment" placeholder="Conte-nos como foi sua experiência com o atendimento..." rows={2} />
                    </div>
                    <div className="flex items-center justify-end">
                      <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors shadow-sm" id="submit-rating-btn" type="button">
                        <span>
                          Enviar avaliação
                        </span>
                        {' '}
                        <span className="material-symbols-outlined text-[18px]">
                          send
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="hidden py-2 flex items-center justify-between gap-4" id="rating-success-view">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[22px]">
                          check
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Avaliação enviada com sucesso!
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Obrigado por avaliar o atendimento do chamado #CH-1035.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
