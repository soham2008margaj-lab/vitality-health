import { useEffect, useState } from 'react';
import {
  Ambulance,
  Bot,
  CheckCircle2,
  PhoneCall,
  ShieldAlert,
  Siren,
  Users,
  X,
} from 'lucide-react';
import FormAlert from './FormAlert';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function EmergencySosModal() {
  const {
    roleView,
    currentUser,
    emergencyModalOpen,
    setEmergencyModalOpen,
    setAiChatOpen,
    setAiInitialQuery,
    emergencyAlerts,
    triggerPatientEmergencyAlert,
    tr,
  } = useHealthStore();

  const [relativeName, setRelativeName] = useState(currentUser?.relativeName || '');
  const [relativePhone, setRelativePhone] = useState(currentUser?.relativePhone || '');
  const [location, setLocation] = useState(currentUser?.location || LOCATIONS[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [dispatchedAlert, setDispatchedAlert] = useState(null);

  useEffect(() => {
    if (emergencyModalOpen) {
      setRelativeName(currentUser?.relativeName || '');
      setRelativePhone(currentUser?.relativePhone || '');
      setLocation(currentUser?.location || LOCATIONS[0]);
      setError('');
      setDispatchedAlert(null);
    }
  }, [emergencyModalOpen, currentUser]);

  if (!emergencyModalOpen || roleView === 'doctor') return null;

  const handleDispatch = (e) => {
    e.preventDefault();
    setError('');
    const res = triggerPatientEmergencyAlert({
      note,
      location,
      relativeName,
      relativePhone,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setDispatchedAlert(res.alert);
    setNote('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tr('Emergency SOS Alert')}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md"
    >
      <div className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-red-200/80 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-sm">
              <Siren className="h-6 w-6" />
            </div>
            <div>
              <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700 ring-1 ring-red-200">
                {tr('Patient Emergency SOS (Demo Simulation)')}
              </span>
              <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                {tr('Notify Ambulance, Police & Relative')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEmergencyModalOpen(false)}
            aria-label="Close emergency dialog"
            className="rounded-xl border border-slate-200 bg-white/80 p-2 text-slate-600 hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {dispatchedAlert ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-emerald-950">
              <div className="flex items-center gap-2 font-display text-base font-extrabold">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                {tr('Emergency Notifications Dispatched')} ({dispatchedAlert.id})
              </div>
              <p className="mt-1 text-xs text-emerald-800">
                {tr('Simulated alert logged for')} {dispatchedAlert.patientName} ({tr(dispatchedAlert.location)}).
              </p>
            </div>

            <div className="space-y-2.5">
              {dispatchedAlert.recipients.map((rec) => (
                <div
                  key={rec.type}
                  className="glass-card flex items-center justify-between rounded-2xl p-3.5"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{tr(rec.type)}</p>
                    <p className="text-xs text-slate-600">{rec.target}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                    {tr(rec.status)}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50/80 p-3 text-xs font-semibold text-red-800">
              {tr('For a real life-threatening emergency, immediately call 108 (Ambulance) or 112 (Police).')}
            </div>

            <div className="flex flex-wrap justify-between gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEmergencyModalOpen(false);
                  setAiInitialQuery(dispatchedAlert.note || '');
                  setAiChatOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
              >
                <Bot className="h-4 w-4" />
                {tr('Ask 24×7 AI First-Aid While Waiting')}
              </button>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setDispatchedAlert(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  {tr('Send Another Alert')}
                </button>
                <button
                  type="button"
                  onClick={() => setEmergencyModalOpen(false)}
                  className="rounded-xl bg-[#0B5ED7] px-5 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDispatch} className="mt-5 space-y-4">
            <FormAlert message={error} />

            {/* 3 Target Recipients Preview */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="glass-inset rounded-2xl p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-red-700">
                  <Ambulance className="h-4 w-4" />
                  <span>{tr('Ambulance')}</span>
                </div>
                <p className="mt-1 font-semibold text-slate-800">108 Dispatch</p>
              </div>
              <div className="glass-inset rounded-2xl p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#0B5ED7]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>{tr('Police')}</span>
                </div>
                <p className="mt-1 font-semibold text-slate-800">112 Helpline</p>
              </div>
              <div className="glass-inset rounded-2xl p-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#0D9488]">
                  <Users className="h-4 w-4" />
                  <span>{tr('Relative')}</span>
                </div>
                <p className="mt-1 truncate font-semibold text-slate-800">
                  {relativePhone || tr('Not set')}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {tr('Relative Name')}
                </label>
                <input
                  type="text"
                  value={relativeName}
                  onChange={(e) => setRelativeName(e.target.value)}
                  placeholder="e.g., Sunita Kulkarni"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {tr('Relative Mobile Number *')}
                </label>
                <input
                  type="tel"
                  value={relativePhone}
                  onChange={(e) => setRelativePhone(e.target.value)}
                  placeholder="+91 98221 55090"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('City')}</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-sm outline-none focus:border-red-500"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{tr(l)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {tr('Emergency Note (Optional)')}
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Chest pain, fall, road help..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-red-700"
            >
              <PhoneCall className="h-4 w-4" />
              {tr('Send Emergency Alert Now')}
            </button>

            <button
              type="button"
              onClick={() => {
                setEmergencyModalOpen(false);
                if (note.trim()) setAiInitialQuery(note.trim());
                setAiChatOpen(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50/90 py-2.5 text-xs font-extrabold text-[#0D9488] transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
            >
              <Bot className="h-4 w-4" />
              {tr('Need Immediate First-Aid Steps? Open 24×7 AI Chat')}
            </button>

            {emergencyAlerts.length > 0 && (
              <p className="text-center text-[11px] text-slate-500">
                {emergencyAlerts.length} {tr('Demo SOS alert(s) logged this session')}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
