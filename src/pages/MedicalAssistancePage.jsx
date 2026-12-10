import { useState } from 'react';
import { Building2, CheckCircle2, MapPin, Phone, Pill, Send } from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function MedicalAssistancePage() {
  const {
    currentUser,
    providers,
    medicalRequests,
    submitMedicalRequest,
    updateMedicalRequestStatus,
    navigate,
    tr,
  } = useHealthStore();

  const [form, setForm] = useState({
    type: 'Medicine Assistance',
    title: '',
    location: currentUser?.location || LOCATIONS[0],
    hospitalName: '',
    patientName: currentUser?.name || '',
    contactPhone: currentUser?.phone || '',
    urgency: 'Standard',
    notes: '',
  });
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 3) {
      setError('Please describe the medicine or medical assistance needed.');
      return;
    }
    if (form.patientName.trim().length < 2 || form.contactPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter patient name and a valid 10-digit contact number.');
      return;
    }
    const res = submitMedicalRequest(form);
    if (res.ok) {
      setLastSubmitted(res.request);
      setForm((prev) => ({ ...prev, title: '', hospitalName: '', notes: '' }));
    }
  };

  return (
    <div>
      <PageHeader
        badge="Module 2 · Medical Assistance"
        title="Medicine & Medical Assistance"
        subtitle="Request essential medicines, insulin, or medical equipment support and view verified assistance providers."
        actions={
            <button
              type="button"
              onClick={() => navigate('find-donors')}
              className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
            >
              {tr('Find Blood Donors')}
            </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Request Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B5ED7]">
                <Pill className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {tr('Submit Medical Assistance Request')}
                </h2>
                <p className="text-xs text-slate-500">Demo request form — tracked immediately below</p>
              </div>
            </div>

            <FormAlert message={error} />

            {lastSubmitted && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">Request {lastSubmitted.id} Submitted ({lastSubmitted.status})</p>
                  <p className="mt-0.5">Matched Partner: {lastSubmitted.matchedProvider}</p>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Assistance Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                >
                  <option>Medicine Assistance</option>
                  <option>Diagnostic Support</option>
                  <option>Medical Equipment Aid</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Urgency</label>
                <select
                  value={form.urgency}
                  onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                >
                  <option>Standard</option>
                  <option>Urgent</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Medicine / Assistance Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Monthly Insulin Refill or Blood Pressure Medicines"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">City *</label>
                <select
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Hospital / Clinic Name</label>
                <input
                  type="text"
                  value={form.hospitalName}
                  onChange={(e) => setForm({ ...form, hospitalName: e.target.value })}
                  placeholder="Optional prescribing clinic"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Patient / Requester Name *</label>
                <input
                  type="text"
                  value={form.patientName}
                  onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Contact Phone *</label>
                <input
                  type="tel"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Prescription / Notes</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Additional details for the pharmacy or assistance desk..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] py-3 text-sm font-bold text-white transition hover:bg-[#094BB0]"
            >
              <Send className="h-4 w-4" />
              {tr('Submit Medical Assistance Request')}
            </button>
          </form>

          {/* Assistance Providers Directory */}
          <div className="space-y-4 lg:col-span-6">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Sample Assistance Providers &amp; Pharmacies
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Verified sample partners coordinating medicine subsidies, equipment, and blood units.
              </p>
              <div className="mt-4 space-y-3">
                {providers.map((prov) => (
                  <div key={prov.id} className="glass-card rounded-xl p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#0B5ED7]">
                          {prov.category}
                        </span>
                        <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900">{prov.name}</h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
                        {prov.location}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-600">
                      <Building2 className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
                      {prov.supportAreas.join(' · ')}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <Phone className="h-3.5 w-3.5" /> {prov.contact} · {prov.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Request Tracking Dashboard */}
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Medical &amp; Blood Request Tracker ({medicalRequests.length})
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Track status from Pending → Matched → Dispatched → Fulfilled.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {medicalRequests.map((req) => (
              <div key={req.id} className="glass-card flex flex-col justify-between rounded-2xl p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">{req.id} · {req.type}</span>
                    <StatusBadge status={req.status} />
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-slate-900">{req.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {req.hospitalName} ({req.location}) · <StatusBadge status={req.urgency} />
                  </p>
                  <p className="mt-2 rounded-lg bg-white p-2 text-[11px] font-medium text-[#0F766E] ring-1 ring-slate-200/80">
                    Match: {req.matchedProvider}
                  </p>
                </div>

                {req.status !== 'Fulfilled' && (
                  <div className="mt-3 flex gap-2 border-t border-slate-200 pt-3">
                    {req.status === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => updateMedicalRequestStatus(req.id, 'Matched')}
                        className="rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-[#0F766E] hover:bg-teal-100"
                      >
                        Mark Matched
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => updateMedicalRequestStatus(req.id, 'Fulfilled')}
                      className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      Mark Fulfilled
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
