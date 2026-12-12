import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: "DocVers — Site e Área do cliente — mapa de telas" };

const GRUPOS = [
  {
    "nome": "Site público (sem login)",
    "telas": [
      {
        "rota": "/",
        "titulo": "DocVers — Gestão e Versionamento de Documentos para Instituições de Ensino"
      },
      {
        "rota": "/servicos",
        "titulo": "DocVers - Serviços | Gestão Documental para Redes de Ensino"
      },
      {
        "rota": "/planos",
        "titulo": "Planos e Preços — DocVers"
      },
      {
        "rota": "/estados/planos--detalhes",
        "titulo": "DocVers - Planos"
      },
      {
        "rota": "/contato",
        "titulo": "Contato e ajuda — DocVers"
      },
      {
        "rota": "/legal",
        "titulo": "DocVers — Documentos Legais"
      },
      {
        "rota": "/estados/legal--cookies",
        "titulo": "DocVers - Legal (Preferências de Cookies)"
      },
      {
        "rota": "/erro",
        "titulo": "DocVers — Estados de Sistema (404, 500 e Manutenção)"
      }
    ]
  },
  {
    "nome": "Acesso",
    "telas": [
      {
        "rota": "/entrar",
        "titulo": "Entrar — DocVers"
      },
      {
        "rota": "/estados/entrar--carregando",
        "titulo": "Entrar - Carregando | DocVers"
      },
      {
        "rota": "/estados/entrar--erro",
        "titulo": "Entrar na DocVers — Erro de Login"
      },
      {
        "rota": "/esqueci-senha",
        "titulo": "Esqueci minha senha — DocVers"
      },
      {
        "rota": "/verifique-email",
        "titulo": "Verifique seu e-mail — DocVers"
      },
      {
        "rota": "/redefinir-senha",
        "titulo": "Redefinir senha — DocVers"
      },
      {
        "rota": "/estados/redefinir-senha--link-expirado",
        "titulo": "Link expirado — DocVers"
      }
    ]
  },
  {
    "nome": "Contratação",
    "telas": [
      {
        "rota": "/contratar",
        "titulo": "Contratar — DocVers"
      },
      {
        "rota": "/contratar-instituicao",
        "titulo": "Contratar — Passo 2: Instituição | DocVers"
      },
      {
        "rota": "/estados/contratar-instituicao--erros",
        "titulo": "Contratar - Passo 2: Instituição | DocVers"
      },
      {
        "rota": "/contratar-pagamento",
        "titulo": "Contratar — Pagamento via Pix | DocVers"
      },
      {
        "rota": "/estados/contratar-pagamento--falha",
        "titulo": "DocVers — Contratar | Passo 3: Pagamento"
      },
      {
        "rota": "/contratar-confirmacao",
        "titulo": "DocVers — Contratação confirmada!"
      }
    ]
  },
  {
    "nome": "Área do cliente (login)",
    "telas": [
      {
        "rota": "/cliente/visao-geral",
        "titulo": "Visão geral — DocVers"
      },
      {
        "rota": "/estados/visao-geral--bloqueada",
        "titulo": "DocVers — Visão geral (Conta Bloqueada)"
      },
      {
        "rota": "/estados/visao-geral--inativa",
        "titulo": "Visão geral — DocVers"
      },
      {
        "rota": "/cliente/polos",
        "titulo": "Polos — DocVers"
      },
      {
        "rota": "/estados/polos--vazio",
        "titulo": "Polos — DocVers"
      },
      {
        "rota": "/estados/polos--novo-polo",
        "titulo": "DocVers — Polos (Matriz)"
      },
      {
        "rota": "/estados/polos--painel",
        "titulo": "Polos — DocVers (Matriz)"
      },
      {
        "rota": "/cliente/utilizacao",
        "titulo": "DocVers — Utilização"
      }
    ]
  },
  {
    "nome": "Chamados",
    "telas": [
      {
        "rota": "/cliente/chamados",
        "titulo": "DocVers — Chamados | Área do Cliente"
      },
      {
        "rota": "/estados/chamados--vazio",
        "titulo": "Chamados — DocVers Portal do Cliente"
      },
      {
        "rota": "/estados/chamados--novo",
        "titulo": "DocVers — Chamados"
      },
      {
        "rota": "/estados/chamados--resolvido",
        "titulo": "DocVers — Chamados (#CH-1035)"
      },
      {
        "rota": "/estados/chamados--mobile-lista",
        "titulo": "DocVers — Chamados"
      },
      {
        "rota": "/estados/chamados--mobile-conversa",
        "titulo": "DocVers — Chamado #CH-1042"
      }
    ]
  },
  {
    "nome": "Conta",
    "telas": [
      {
        "rota": "/cliente/conta",
        "titulo": "Conta — DocVers"
      },
      {
        "rota": "/cliente/conta-seguranca",
        "titulo": "Conta — Segurança | DocVers"
      },
      {
        "rota": "/cliente/conta-credenciais",
        "titulo": "Conta — Credenciais de API | DocVers"
      },
      {
        "rota": "/cliente/conta-plano",
        "titulo": "DocVers — Conta: Plano e faturas"
      },
      {
        "rota": "/estados/conta-plano--cancelar",
        "titulo": "DocVers - Conta (Plano e faturas)"
      },
      {
        "rota": "/estados/conta-credenciais--confirmar",
        "titulo": "DocVers - Conta (Credenciais de API)"
      },
      {
        "rota": "/estados/conta-credenciais--novo-segredo",
        "titulo": "DocVers - Conta (Credenciais de API)"
      }
    ]
  }
];

export default function Telas() {
  const total = GRUPOS.reduce((n, g) => n + g.telas.length, 0);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-8 text-[#131b2e]">
      <h1 className="text-2xl font-bold">DocVers — Site e Área do cliente</h1>
      <p className="mb-6 text-[#454652]">
        Mapa com todas as telas do projeto ({total}). As rotas em <code>/estados</code> são variações (erro, modal, painel, vazio, mobile).
      </p>
      <Link href="/" className="mb-7 inline-block rounded-lg bg-[#3f51b5] px-4 py-2.5 font-semibold text-white no-underline">
        Abrir o início
      </Link>
      {GRUPOS.map((g) => (
        <section key={g.nome} className="mb-4 rounded-xl border border-[#c5c5d4] bg-white px-5 py-4">
          <h2 className="mb-2 text-base font-semibold">
            {g.nome} <small className="font-normal text-[#454652]">({g.telas.length})</small>
          </h2>
          <ul className="m-0 list-none p-0">
            {g.telas.map((t) => (
              <li key={t.rota} className="flex flex-col justify-between gap-0.5 border-t border-[#eef0ff] py-2 text-sm first:border-t-0 sm:flex-row sm:gap-4">
                <Link href={t.rota} className="whitespace-nowrap font-semibold text-[#3f51b5] hover:underline">{t.rota}</Link>
                <span className="text-[#454652] sm:text-right">{t.titulo}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
