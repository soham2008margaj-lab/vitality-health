import { useState } from 'react';
import { CheckCircle2, Droplets, Search, UserPlus } from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { BLOOD_GROUPS, LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function BloodDonationPage() {
  const {
    currentUser,
    medicalRequests,
    submitMedicalRequest,
    registerBloodDonor,
    navigate,
    tr,
  } = useHealthStore();

  const [reqForm, setReqForm] = useState({
    bloodGroup: 'O+',
    units: 1,
    location: currentUser?.location || LOCATIONS[0],
    hospitalName: '',
    patientName: currentUser?.name || '',
    contactPhone: currentUser?.phone || '',
    urgency: 'Urgent',
    notes: '',
  });
  const [reqError, setReqError] = useState('');
  const [createdReq, setCreatedReq] = useState(null);

  const [donorForm, setDonorForm] = useState({
    name: '',
    bloodGroup: 'O+',
    location: LOCATIONS[0],
    area: '',
    phone: '',
  });
  const [donorError, setDonorError] = useState('');
  const [donorSaved, setDonorSaved] = useState(null);

  const bloodRequests = medicalRequests.filter((r) => r.type === 'Blood Request');

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    setReqError('');
    if (reqForm.patientName.trim().length < 2 || reqForm.contactPhone.replace(/\D/g, '').length < 10) {
      setReqError('Please enter patient name and a valid 10-digit contact number.');
      return;
    }
    const res = submitMedicalRequest({
      type: 'Blood Request',
      title: `${reqForm.urgency} ${reqForm.units} Unit(s) ${reqForm.bloodGroup} Blood`,
      bloodGroup: reqForm.bloodGroup,
      units: reqForm.units,
      location: reqForm.location,
      hospitalName: reqForm.hospitalName || 'Partner Hospital',
      patientName: reqForm.patientName,
      contactPhone: reqForm.contactPhone,
      urgency: reqForm.urgency,
      notes: reqForm.notes,
    });
    if (res.ok) {
      setCreatedReq(res.request);
      setReqForm((prev) => ({ ...prev, hospitalName: '', notes: '' }));
    }
  };

  const handleDonorRegister = (e) => {
    e.preventDefault();
    setDonorError('');
    if (donorForm.name.trim().length < 2 || donorForm.phone.replace(/\D/g, '').length < 10) {
      setDonorError('Please enter donor name and a valid 10-digit mobile number.');
      return;
    }
    const saved = registerBloodDonor(donorForm);
    setDonorSaved(saved);
    setDonorForm({ name: '', bloodGroup: 'O+', location: LOCATIONS[0], area: '', phone: '' });
  };

  return (
    <div>
      <PageHeader
        badge="Module 2 · Blood Assistance"
        title="Blood Donation & Emergency Requests"
        subtitle="Submit a blood requirement to auto-match nearby donors, or register as a voluntary blood donor."
        actions={
            <button
              type="button"
              onClick={() => navigate('find-donors', { bloodGroup: reqForm.bloodGroup })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B5ED7] px-4 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
            >
              <Search className="h-3.5 w-3.5" /> {tr('Find Blood Donors')}
            </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Blood Request Form */}
          <form
            onSubmit={handleRequestSubmit}
            className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Droplets className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">{tr('Request Blood Units')}</h2>
                <p className="text-xs text-slate-500">Automatically matches registered demo donors by blood group &amp; city</p>
              </div>
            </div>

            <FormAlert message={reqError} />

            {createdReq && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">Blood Request {createdReq.id} Logged ({createdReq.status})</p>
                  <p className="mt-0.5">Match Result: {createdReq.matchedProvider}</p>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Blood Group *')}</label>
                <select
                  value={reqForm.bloodGroup}
                  onChange={(e) => setReqForm({ ...reqForm, bloodGroup: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-red-700 outline-none focus:border-[#0B5ED7]"
                >
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Units Needed *')}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={reqForm.units}
                  onChange={(e) => setReqForm({ ...reqForm, units: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Urgency')}</label>
                <select
                  value={reqForm.urgency}
                  onChange={(e) => setReqForm({ ...reqForm, urgency: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                >
                  <option>Urgent</option>
                  <option>Critical</option>
                  <option>Standard</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">City *</label>
                <select
                  value={reqForm.location}
                  onChange={(e) => setReqForm({ ...reqForm, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Hospital Name</label>
                <input
                  type="text"
                  value={reqForm.hospitalName}
                  onChange={(e) => setReqForm({ ...reqForm, hospitalName: e.target.value })}
                  placeholder="e.g., Sahyadri Hospital"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Patient / Attendant Name *</label>
                <input
                  type="text"
                  value={reqForm.patientName}
                  onChange={(e) => setReqForm({ ...reqForm, patientName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Contact Number *</label>
                <input
                  type="tel"
                  value={reqForm.contactPhone}
                  onChange={(e) => setReqForm({ ...reqForm, contactPhone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-red-700"
            >
              {tr('Submit Blood Request & Match Donors')}
            </button>
          </form>

          {/* Volunteer Donor Registration */}
          <form
            onSubmit={handleDonorRegister}
            className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">{tr('Register as Blood Donor')}</h2>
                <p className="text-xs text-slate-500">Appear in the searchable donor directory</p>
              </div>
            </div>

            <FormAlert message={donorError} />
            {donorSaved && (
              <FormAlert
                tone="success"
                message={`Added ${donorSaved.name} (${donorSaved.bloodGroup}, ${donorSaved.location}) to demo directory.`}
              />
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
              <input
                type="text"
                value={donorForm.name}
                onChange={(e) => setDonorForm({ ...donorForm, name: e.target.value })}
                placeholder="e.g., Priya Nair"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Blood Group</label>
                <select
                  value={donorForm.bloodGroup}
                  onChange={(e) => setDonorForm({ ...donorForm, bloodGroup: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-red-700 outline-none focus:border-[#0D9488]"
                >
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">City</label>
                <select
                  value={donorForm.location}
                  onChange={(e) => setDonorForm({ ...donorForm, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0D9488]"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Neighborhood / Area</label>
              <input
                type="text"
                value={donorForm.area}
                onChange={(e) => setDonorForm({ ...donorForm, area: e.target.value })}
                placeholder="e.g., Kothrud"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Mobile Number *</label>
              <input
                type="tel"
                value={donorForm.phone}
                onChange={(e) => setDonorForm({ ...donorForm, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0D9488] py-3 text-sm font-bold text-white transition hover:bg-[#0F766E]"
            >
              {tr('Join Demo Donor Directory')}
            </button>
          </form>
        </div>

        {/* Active Blood Requests */}
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {tr('Active Blood Requests')} ({bloodRequests.length})
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bloodRequests.map((req) => (
              <div key={req.id} className="glass-card rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-extrabold text-red-700">
                    {req.bloodGroup}
                  </span>
                  <StatusBadge status={req.status} />
                </div>
                <h3 className="mt-2 font-display text-sm font-bold text-slate-900">{req.title}</h3>
                <p className="mt-1 text-xs text-slate-600">
                  {req.hospitalName} · {req.location}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-[#0F766E]">
                  {req.matchedProvider}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
