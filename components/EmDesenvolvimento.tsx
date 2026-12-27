export default function EmDesenvolvimento({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-8 text-center">
      <span className="material-symbols-outlined text-[40px] text-outline">construction</span>
      <h2 className="mt-2 font-headline-sm text-headline-sm text-on-surface">{titulo}: em desenvolvimento</h2>
      <p className="mt-1 text-on-surface-variant">{children}</p>
    </section>
  );
}
