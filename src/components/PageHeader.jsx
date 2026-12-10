import { useHealthStore } from '../hooks/useHealthStore';

export default function PageHeader({ badge, title, subtitle, actions }) {
  const { tr } = useHealthStore();

  return (
    <div className="glass-matte border-x-0 border-t-0">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          {badge && (
            <span className="inline-flex items-center rounded-full bg-blue-50/90 px-3 py-1 text-xs font-bold text-[#0B5ED7] ring-1 ring-blue-100">
              {tr(badge)}
            </span>
          )}
          <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {tr(title)}
          </h1>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{tr(subtitle)}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
