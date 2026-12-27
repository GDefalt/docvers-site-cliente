export default function Aviso({ children, tom = 'info' }: { children: React.ReactNode; tom?: 'info' | 'erro' }) {
  return (
    <div
      role={tom === 'erro' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 font-body-md text-body-md ${
        tom === 'erro'
          ? 'border-error/40 bg-error-container text-on-error-container'
          : 'border-tertiary-fixed-dim bg-tertiary-fixed/70 text-on-tertiary-fixed-variant'
      }`}
    >
      <span className="material-symbols-outlined text-[20px] shrink-0">{tom === 'erro' ? 'error' : 'info'}</span>
      <div>{children}</div>
    </div>
  );
}
