import { CheckCircle2, Info } from 'lucide-react';
import { useHealthStore } from '../hooks/useHealthStore';

export default function ToastBanner() {
  const { toast } = useHealthStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl ring-1 ring-white/15"
    >
      {toast.tone === 'info' ? (
        <Info className="h-4 w-4 text-sky-400" />
      ) : (
        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}
