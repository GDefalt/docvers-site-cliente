# DocVers — Site público e Área do cliente (Next.js)

Protótipo navegável em Next.js com **42 telas** (site público, contratação, área do cliente e estados).

## Layouts padronizados

| Grupo | Telas | Layout |
|---|---|---|
| `(public)` | início, serviços, planos, contato, legal, contratação e seus estados | `PublicHeader` + `PublicFooter` |
| `(cliente)` | `/cliente/*` e estados da área logada | `ClienteShell`: barra lateral (Visão geral, Polos, Utilização, Chamados, Conta, Central de ajuda) + cabeçalho com menu do usuário; gaveta no mobile |
| `(bare)` | entrar, esqueci/redefinir senha, verifique e-mail, versões mobile de chamados | sem shell (telas de entrada/tela cheia) |

O item ativo da barra lateral é calculado pela rota, inclusive nos estados (ex.: `/estados/chamados--vazio` marca "Chamados").
Para mudar a navegação, edite `components/shell/*`.

## Chamados

A tela `/cliente/chamados` ganhou as sub-abas **Conversa** e **Descrição**. O conteúdo da Descrição é genérico por enquanto (texto de exemplo, categoria, prioridade, canal, anexos) e deve ser ligado aos dados reais do chamado.

## Como rodar

Requer Node 20+ (testado no Node 22).

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # serve o build
```

Abra `/telas` para ver o mapa de todas as telas.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 (tema do Stitch em `tailwind.config.js`).
Fontes Inter e ícones Material Symbols são locais (`public/assets/fonts`), sem CDN.

## Estrutura

```
app/(grupo)/<rota>/page.tsx      metadata (título) da tela
app/(grupo)/<rota>/content.tsx   markup da tela em JSX (+ script de comportamento, quando houver)
app/(grupo)/layout.tsx           shell compartilhado do grupo (barra lateral / cabeçalho / rodapé)
app/(grupo)/estados/...          modais, painéis, erros, vazios e mobile (uma rota por estado)
app/telas/page.tsx               mapa de telas
components/shell/                componentes de layout padronizados (editar aqui muda todas as telas do grupo)
components/GlobalBehavior.tsx    navegação por data-href, avisos "em breve", formulários data-next, fallback de imagens
lib/usePageScript.ts             executa o script original de cada tela e limpa ao sair
public/assets/                   fontes e ilustrações locais
```

Os parênteses em `(grupo)` são route groups do Next: não aparecem na URL.

## Fluxos ligados

Site público (planos com cobrança mensal/anual, serviços, legal com abas e `#hash`), contratação (dados → pagamento → confirmação), login → visão geral, recuperação de senha, polos, utilização, chamados, conta, credenciais e plano. Itens fora do escopo mostram "Esta tela ainda não faz parte do protótipo.".

## Pontos de atenção (próximos passos)

- **Modais, abas e filtros ainda rodam o script original** (`usePageScript`, dentro de cada `content.tsx`). Ao integrar com a API, converter cada um para estado/hooks do React.
- Cada tela é um estado estático: sem API nem autenticação real.
- Imagens geradas pelo Stitch (hospedadas no Google) podem falhar offline; há fallback local.

## Integração com o back-end

Back-end: [DocVers_Back_SiteCliente](https://github.com/MarcoMazanti/DocVers_Back_SiteCliente). O front não acessa o banco: o navegador chama `/api/*` e o Next repassa para `BACKEND_URL`.

```bash
cp .env.example .env.local   # BACKEND_URL=http://localhost:8081
npm run dev                  # ou: npm run build && npm start
```

`BACKEND_URL` é lido no build: ao mudar, gere o build de novo.

No back-end: `CONTRATACAO_LIBERADA=true` para aceitar contratações, planos ativos cadastrados na tabela `plano` (`ESSENCIAL`, `PROFISSIONAL`, `REDE`) e, em HTTPS, `COOKIE_SECURE=true`.

| Tela | Endpoint |
|---|---|
| Início, Planos, Contratar | `GET /api/planos` |
| Revisão da contratação | `POST /api/contratacao` |
| Entrar / Sair | `POST /api/auth/login`, `/logout` |
| Área do cliente, Visão geral, Conta | `GET /api/auth/me` |

Sem endpoint no back-end: polos, utilização, chamados, segurança, credenciais e pagamentos mostram "em desenvolvimento" (nenhum dado fictício na área logada); recuperação de senha e contato estão desativados. Documentos: `GET /api/docInfo/all` (repassado à API de Documentação, que precisa estar no ar em `DOCS_API_URL` no back-end).

Documentos (contrato da branch `prod` de [DocVers_Back](https://github.com/MarcoMazanti/DocVers_Back)): listar, criar (`/api/documentacao/create/full`, até 20 MB), baixar e gerenciar tags (`/api/tags`; só a Matriz cria).
