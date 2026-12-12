'use client';

import { usePageScript } from '@/lib/usePageScript';

const SCRIPT = `    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');

    dropzone.addEventListener('click', () => fileInput.click());

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('border-primary', 'bg-primary-fixed/20');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('border-primary', 'bg-primary-fixed/20');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('border-primary', 'bg-primary-fixed/20');
    });`;

export default function Content() {
  usePageScript(SCRIPT);
  return (
    <>
      <style>{`.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }`}</style>
      <div className="col-span-12 md:col-span-5 lg:col-span-4 border-r border-outline-variant bg-surface-container-lowest overflow-y-auto divide-y divide-outline-variant">
        <div className="p-4 bg-primary-fixed/40 border-l-4 border-primary">
          <div className="flex items-center justify-between mb-1">
            <span className="font-label-sm text-label-sm text-primary">
              #CH-2048
            </span>
            {' '}
            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
              Em andamento
            </span>
          </div>
          <p className="font-title-md text-title-md text-on-surface mb-1">
            Erro ao sincronizar histórico escolar do Polo Campinas
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Documentos e Versionamento • Há 2 horas
          </p>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              #CH-2045
            </span>
            {' '}
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              Aguardando
            </span>
          </div>
          <p className="font-title-md text-title-md text-on-surface mb-1">
            Dúvida sobre webhook de assinatura digital
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Integração / API • Ontem
          </p>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              #CH-2039
            </span>
            {' '}
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              Resolvido
            </span>
          </div>
          <p className="font-title-md text-title-md text-on-surface mb-1">
            Inclusão de novo Polo Regional em Belo Horizonte
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Polos e Unidades • 14 Mai
          </p>
        </div>
      </div>
      <div className="hidden md:flex md:col-span-7 lg:col-span-8 flex-col bg-surface p-6 space-y-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-primary">
              #CH-2048 • Alta Prioridade
            </span>
            {' '}
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Aberto em 16/05/2025 às 09:42
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Erro ao sincronizar histórico escolar do Polo Campinas
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Ao tentar publicar a versão 2.4 do modelo de Histórico Escolar para o Polo Campinas, o sistema retorna falha de validação de assinatura.
          </p>
        </div>
      </div>
      <div className="fixed inset-0 z-40 bg-on-background/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-2xl bg-surface-container-lowest border border-outline-variant rounded-xl shadow-2xl overflow-hidden my-auto" role="dialog">
          <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-container-lowest">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">
                  add_comment
                </span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Novo chamado
              </h2>
            </div>
            <button aria-label="Fechar modal" className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer" data-href="/cliente/chamados" type="button">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <form className="p-6 space-y-5 max-h-[calc(100vh-12rem)] overflow-y-auto" id="novo-chamado-form" noValidate>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="assunto">
                Assunto
                {' '}
                <span className="text-error">
                  *
                </span>
              </label>
              {' '}
              <input aria-describedby="assunto-error" aria-invalid="true" className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-error text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error transition-colors" id="assunto" name="assunto" placeholder="Ex.: Falha na sincronização de documentos do Polo" type="text" defaultValue="" />
              <p className="mt-1.5 flex items-center gap-1.5 font-body-sm text-body-sm text-error" id="assunto-error">
                <span className="material-symbols-outlined text-[16px]">
                  error
                </span>
                {' '}
                <span>
                  Informe um assunto para o chamado
                </span>
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="categoria">
                  Categoria
                </label>
                {' '}
                <select className="w-full h-10 px-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" id="categoria" name="categoria" defaultValue="documentos">
                  <option value="integracao">
                    Integração / API
                  </option>
                  <option value="documentos">
                    Documentos e Versionamento
                  </option>
                  <option value="polos">
                    Polos e Unidades
                  </option>
                  <option value="financeiro">
                    Financeiro / Plano
                  </option>
                </select>
              </div>
              <div>
                <span className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                  Prioridade
                </span>
                <div aria-label="Prioridade" className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-surface-container-low border border-outline-variant" role="radiogroup">
                  <label className="cursor-pointer">
                    <input className="sr-only peer" name="prioridade" type="radio" value="baixa" />
                    {' '}
                    <span className="flex items-center justify-center h-8 rounded-md font-label-md text-label-md text-on-surface-variant peer-checked:bg-surface-container-lowest peer-checked:text-primary peer-checked:font-semibold peer-checked:shadow-sm transition-all">
                      Baixa
                    </span>
                  </label>
                  {' '}
                  <label className="cursor-pointer">
                    <input defaultChecked className="sr-only peer" name="prioridade" type="radio" value="media" />
                    {' '}
                    <span className="flex items-center justify-center h-8 rounded-md font-label-md text-label-md text-on-surface-variant peer-checked:bg-surface-container-lowest peer-checked:text-primary peer-checked:font-semibold peer-checked:shadow-sm transition-all">
                      Média
                    </span>
                  </label>
                  {' '}
                  <label className="cursor-pointer">
                    <input className="sr-only peer" name="prioridade" type="radio" value="alta" />
                    {' '}
                    <span className="flex items-center justify-center h-8 rounded-md font-label-md text-label-md text-on-surface-variant peer-checked:bg-surface-container-lowest peer-checked:text-primary peer-checked:font-semibold peer-checked:shadow-sm transition-all">
                      Alta
                    </span>
                  </label>
                  {' '}
                  <label className="cursor-pointer">
                    <input className="sr-only peer" name="prioridade" type="radio" value="urgente" />
                    {' '}
                    <span className="flex items-center justify-center h-8 rounded-md font-label-md text-label-md text-on-surface-variant peer-checked:bg-surface-container-lowest peer-checked:text-error peer-checked:font-semibold peer-checked:shadow-sm transition-all">
                      Urgente
                    </span>
                  </label>
                </div>
              </div>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="descricao">
                Descrição
                {' '}
                <span className="text-error">
                  *
                </span>
              </label>
              {' '}
              <textarea aria-describedby="descricao-error" aria-invalid="true" className="w-full p-3 rounded-lg bg-surface-container-lowest border border-error text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error transition-colors resize-none" id="descricao" name="descricao" placeholder="Descreva os passos para reproduzir o problema, unidade afetada e mensagens de erro..." rows={4} defaultValue={"Erro no envio"} />
              <p className="mt-1.5 flex items-center gap-1.5 font-body-sm text-body-sm text-error" id="descricao-error">
                <span className="material-symbols-outlined text-[16px]">
                  error
                </span>
                {' '}
                <span>
                  Descreva o problema com pelo menos 20 caracteres
                </span>
              </p>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                Anexos
              </label>
              <div className="border-2 border-dashed border-outline-variant rounded-xl bg-surface-container-low/60 hover:bg-surface-container-low hover:border-primary/50 transition-colors p-5 text-center cursor-pointer" id="dropzone">
                <input className="hidden" id="file-input" multiple type="file" />
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">
                      cloud_upload
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Arraste arquivos aqui ou clique para selecionar • Máx. 10 MB por arquivo
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2" id="attached-files">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant text-on-surface">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    description
                  </span>
                  {' '}
                  <span className="font-label-md text-label-md">
                    log-sincronizacao-polo.pdf
                  </span>
                  {' '}
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    (1,4 MB)
                  </span>
                  {' '}
                  <button aria-label="Remover anexo" className="ml-1 text-on-surface-variant hover:text-error transition-colors flex items-center justify-center" onClick={(e) => { e.currentTarget.parentElement.remove(); }} type="button">
                    <span className="material-symbols-outlined text-[16px]">
                      close
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </form>
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-outline-variant bg-surface-container-low/50">
            <button className="h-10 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer" data-href="/cliente/chamados" type="button">
              Cancelar
            </button>
            {' '}
            <button className="h-10 px-5 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 flex items-center gap-2" form="novo-chamado-form" type="submit">
              <span>
                Abrir chamado
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
