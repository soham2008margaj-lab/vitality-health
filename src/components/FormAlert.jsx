import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export default function FormAlert({ tone = 'error', message }) {
  if (!message) return null;

  const styles =
    tone === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
      : tone === 'warning' || tone === 'info'
        ? 'border-blue-200 bg-blue-50 text-blue-900'
        : 'border-red-200 bg-red-50 text-red-800';

  const Icon =
    tone === 'success' ? CheckCircle2 : tone === 'warning' || tone === 'info' ? Info : AlertCircle;

  return (
    <div role="alert" className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${styles}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
