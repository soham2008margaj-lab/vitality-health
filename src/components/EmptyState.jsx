import { useHealthStore } from '../hooks/useHealthStore';

export default function EmptyState({ icon: Icon, title, subtitle, actionLabel, onAction }) {
  const { tr } = useHealthStore();
  return (
    <div className="glass-card rounded-2xl border-dashed border-slate-300/80 p-8 text-center">
      {Icon && (
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0B5ED7]">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="mt-3 font-display text-base font-bold text-slate-900">{tr(title)}</h3>
      {subtitle && <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">{tr(subtitle)}</p>}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 rounded-xl bg-[#0B5ED7] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#094BB0]"
        >
          {tr(actionLabel)}
        </button>
      )}
    </div>
  );
}
