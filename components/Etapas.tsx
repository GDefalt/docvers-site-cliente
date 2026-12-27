const ETAPAS = ['Plano', 'Instituição', 'Revisão', 'Confirmação'];

export default function Etapas({ atual }: { atual: number }) {
  return (
    <nav aria-label="Progresso da contratação" className="mb-8">
      <ol className="grid grid-cols-4 gap-2">
        {ETAPAS.map((nome, i) => (
          <li key={nome} aria-current={i + 1 === atual ? 'step' : undefined} className="flex flex-col items-center gap-2 text-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md ${
              i + 1 < atual ? 'bg-secondary text-on-secondary' : i + 1 === atual ? 'bg-primary text-on-primary ring-4 ring-primary-fixed' : 'border border-outline-variant text-on-surface-variant'
            }`}>
              {i + 1 < atual ? '✓' : i + 1}
            </span>
            <span className="font-label-md text-label-md text-on-surface">{nome}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
