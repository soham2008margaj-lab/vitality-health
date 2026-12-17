import { useHealthStore } from '../hooks/useHealthStore';

export default function BrandLogo({ light = false, size = 'md' }) {
  const { tr } = useHealthStore();
  const boxSize =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-14 w-14' : 'h-12 w-12';
  const imgSize =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const subSize =
    size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xs' : 'text-[11px]';

  return (
    <div className="flex items-center gap-3 shrink-0">
      <div
        className={`brand-emblem-box flex ${boxSize} shrink-0 items-center justify-center rounded-2xl backdrop-blur-md shadow-sm ${
          light
            ? 'bg-white/95 ring-1 ring-white/40'
            : 'bg-white/85 ring-1 ring-blue-100/90'
        }`}
      >
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt="Vitality logo"
          className={`${imgSize} object-contain`}
        />
      </div>
      <div className="min-w-0">
        <span
          className={`block font-display ${titleSize} font-extrabold tracking-tight whitespace-nowrap ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          Vital<span className={light ? 'text-emerald-300' : 'text-[#0D9488]'}>ity</span>
        </span>
        <span
          className={`hidden ${subSize} font-medium tracking-wide whitespace-nowrap sm:block ${
            light ? 'text-blue-100/80' : 'text-slate-500'
          }`}
        >
          {tr('Healthcare & Human Welfare')}
        </span>
      </div>
    </div>
  );
}
