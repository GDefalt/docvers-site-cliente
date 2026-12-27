'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import Etapas from '@/components/Etapas';
import type { ContratacaoResposta } from '@/lib/api';
import { contratacaoStore } from '@/lib/contratacaoStore';
import { data } from '@/lib/format';

function Credencial({ rotulo, valor }: { rotulo: string; valor: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <div>
      <p className="font-label-lg text-label-lg text-on-surface mb-1">{rotulo}</p>
      <div className="flex gap-2">
        <input readOnly aria-label={rotulo} value={valor} onFocus={(e) => e.target.select()}
          className="flex-1 min-w-0 h-10 px-3 rounded-lg bg-surface-container-low border border-outline-variant font-mono text-sm" />
        <button type="button" className="px-4 rounded-lg border border-outline-variant font-label-lg text-label-lg"
          onClick={() => navigator.clipboard.writeText(valor).then(() => setCopiado(true), () => {})}>
          {copiado ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
    </div>
  );
}

export default function Content() {
  const router = useRouter();
  const [r, setR] = useState<ContratacaoResposta>();

  useEffect(() => {
    if (contratacaoStore.resposta) setR(contratacaoStore.resposta);
    else router.replace('/contratar');
  }, [router]);

  if (!r) return <main className="flex-1" />;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <Etapas atual={4} />
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">Contratação confirmada!</h1>
          <p className="mt-2 text-on-surface-variant">
            Plano {contratacaoStore.plano?.nome ?? r.plano}, válido até {data(r.dataFim)}.
          </p>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant break-all">Contrato {r.codigoContrato}</p>
        </div>
        <Aviso>Guarde suas credenciais de API agora: o client_secret é exibido somente nesta tela e não pode ser recuperado.</Aviso>
        <Credencial rotulo="client_id" valor={r.clientId} />
        <Credencial rotulo="client_secret" valor={r.clientSecret} />
        <div className="text-center">
          <Link href="/entrar" className="inline-block px-6 py-3 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary">Entrar na minha conta</Link>
        </div>
      </section>
    </main>
  );
}
