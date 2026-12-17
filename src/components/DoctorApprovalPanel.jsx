import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  Clock,
  Phone,
  Timer,
  X,
} from 'lucide-react';
import EmptyState from './EmptyState';
import FormAlert from './FormAlert';
import StatusBadge from './StatusBadge';
import { useHealthStore } from '../hooks/useHealthStore';

const TOTAL_WINDOW_MS = 30 * 60 * 1000;
const QUICK_REASONS = ['Slot conflict', 'Emergency surgery', 'Reschedule requested'];

function formatRemaining(ms) {
  if (ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function DoctorApprovalPanel({ doctorId }) {
  const { appointments, respondToAppointment, tr } = useHealthStore();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [notes, setNotes] = useState({});
  const [error, setError] = useState('');

  const myPending = appointments.filter(
    (a) => a.doctorId === doctorId && a.status === 'Pending Approval'
  );
  const allPending = appointments.filter((a) => a.status === 'Pending Approval');

  const [scope, setScope] = useState(myPending.length > 0 ? 'mine' : 'all');

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (myPending.length > 0) setScope('mine');
  }, [myPending.length]);

  const queue = scope === 'mine' ? myPending : allPending;
  const recentDecisions = appointments
    .filter((a) => ['Accepted', 'Rejected', 'Expired'].includes(a.status))
    .slice(0, 4);

  const handleDecision = (aptId, decision) => {
    setError('');
    const res = respondToAppointment(aptId, decision, notes[aptId] || '');
    if (!res.ok) {
      setError(res.error);
    }
  };

  return (
    <section className="glass-panel rounded-2xl border-amber-200/70 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/70 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
            <Timer className="h-3.5 w-3.5" />
            {tr('30-Minute Response Window')}
          </span>
          <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
            {tr('Appointment Requests — Accept or Reject Within Half Hour')}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Incoming patient requests wait for your decision for 30 minutes before expiring automatically. Rejecting immediately releases the 1-hour slot.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100/90 p-1">
          <button
            type="button"
            onClick={() => setScope('mine')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              scope === 'mine' ? 'bg-[#0B5ED7] text-white' : 'text-slate-600'
            }`}
          >
            My Requests ({myPending.length})
          </button>
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              scope === 'all' ? 'bg-[#0D9488] text-white' : 'text-slate-600'
            }`}
          >
            All Clinic Queue ({allPending.length})
          </button>
        </div>
      </div>

      <div className="mt-4">
        <FormAlert message={error} />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {queue.length === 0 ? (
          <div className="md:col-span-2">
            <EmptyState
              icon={CalendarClock}
              title="No pending appointment requests waiting"
              subtitle="When a patient books a 1-hour slot from Patient View, it appears here with a live 30-minute countdown to Accept or Reject."
            />
          </div>
        ) : (
          queue.map((apt) => {
            const deadlineMs = apt.responseDeadline
              ? new Date(apt.responseDeadline).getTime()
              : nowMs + TOTAL_WINDOW_MS;
            const remainingMs = Math.max(0, deadlineMs - nowMs);
            const isExpired = remainingMs <= 0;
            const pct = Math.min(100, Math.max(0, (remainingMs / TOTAL_WINDOW_MS) * 100));
            const isUrgent = remainingMs > 0 && remainingMs <= 5 * 60 * 1000;
            const isWarning = remainingMs > 5 * 60 * 1000 && remainingMs <= 12 * 60 * 1000;

            return (
              <div
                key={apt.id}
                className="glass-card flex flex-col justify-between rounded-2xl border-amber-200/80 p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      {apt.id} · {apt.date} · {apt.slot}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ring-1 ${
                        isExpired
                          ? 'bg-red-50 text-red-700 ring-red-200'
                          : isUrgent
                            ? 'bg-red-50 text-red-700 ring-red-200'
                            : isWarning
                              ? 'bg-amber-50 text-amber-800 ring-amber-200'
                              : 'bg-teal-50 text-[#0F766E] ring-teal-200'
                      }`}
                    >
                      <Timer className="h-3 w-3" />
                      {isExpired ? 'Expired (00:00)' : `${formatRemaining(remainingMs)} left`}
                    </span>
                  </div>

                  {/* 30-Min Countdown Progress Bar */}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isExpired || isUrgent
                          ? 'bg-red-500'
                          : isWarning
                            ? 'bg-amber-500'
                            : 'bg-[#0D9488]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {apt.patientName}
                      </h3>
                      <p className="text-xs font-semibold text-[#0B5ED7]">
                        {apt.doctorName} · {apt.specialization}
                      </p>
                    </div>
                    <StatusBadge status={isExpired ? 'Expired' : apt.status} />
                  </div>

                  <div className="mt-2 space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {apt.patientPhone}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                      Reason: {apt.reason}
                    </p>
                    {apt.paidAmount && (
                      <p className="font-semibold text-emerald-700">
                        Paid: ₹{apt.paidAmount} ({apt.paymentMethod || 'Demo'})
                      </p>
                    )}
                  </div>

                  {/* Optional Decision Note & Quick Reasons */}
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_REASONS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setNotes((prev) => ({ ...prev, [apt.id]: r }))}
                          className="rounded-lg border border-slate-200 bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 hover:border-[#0B5ED7] hover:text-[#0B5ED7]"
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={notes[apt.id] || ''}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [apt.id]: e.target.value }))
                      }
                      placeholder="Optional note / reason for patient..."
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white/85 px-3 py-1.5 text-xs outline-none focus:border-[#0B5ED7]"
                    />
                  </div>
                </div>

                {isExpired ? (
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    30-minute response window elapsed.
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200/70 pt-3">
                    <button
                      type="button"
                      onClick={() => handleDecision(apt.id, 'Accepted')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0D9488] py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
                    >
                      <Check className="h-4 w-4" />
                      {tr('Accept')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(apt.id, 'Rejected')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50/85 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100"
                    >
                      <X className="h-4 w-4" />
                      {tr('Reject')}
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {recentDecisions.length > 0 && (
        <div className="mt-5 border-t border-slate-200/70 pt-4">
          <p className="text-[11px] font-bold text-slate-500 uppercase">
            Recent Decisions ({recentDecisions.length})
          </p>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {recentDecisions.map((d) => (
              <div key={d.id} className="glass-inset rounded-xl p-3 text-xs">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-slate-800">{d.id}</span>
                  <StatusBadge status={d.status} />
                </div>
                <p className="mt-1 truncate font-semibold text-slate-700">{d.patientName}</p>
                <p className="truncate text-[11px] text-slate-500">
                  {d.slot} · {d.decisionNote || d.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
