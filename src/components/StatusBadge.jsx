import { useHealthStore } from '../hooks/useHealthStore';

const STATUS_STYLES = {
  Confirmed: 'bg-blue-50 text-[#0B5ED7] ring-blue-200',
  'Pending Approval': 'bg-amber-50 text-amber-800 ring-amber-200',
  Completed: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 ring-slate-200',
  Rejected: 'bg-red-50 text-red-700 ring-red-200',
  Expired: 'bg-slate-100 text-slate-500 ring-slate-300',
  Pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  Matched: 'bg-teal-50 text-[#0F766E] ring-teal-200',
  Dispatched: 'bg-sky-50 text-sky-800 ring-sky-200',
  Fulfilled: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  Accepted: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  'In Progress': 'bg-indigo-50 text-indigo-800 ring-indigo-200',
  Urgent: 'bg-amber-50 text-amber-800 ring-amber-200',
  Critical: 'bg-red-50 text-red-700 ring-red-200',
  Standard: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export default function StatusBadge({ status }) {
  const { tr } = useHealthStore();
  const cls = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 ring-slate-200';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${cls}`}
    >
      {tr(status)}
    </span>
  );
}
