import { useState } from 'react';
import { CheckCircle2, HeartHandshake, ShieldCheck, UserPlus } from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

const SKILL_OPTIONS = [
  'Hospital Transportation',
  'Medical Supplies',
  'Elderly Care',
  'First Aid & Triage Help',
  'Blood Donor Outreach',
];

export default function VolunteerRegistrationPage() {
  const { volunteers, registerVolunteer, navigate, tr } = useHealthStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: LOCATIONS[0],
    skills: ['Hospital Transportation'],
    availability: 'Weekdays & Weekends',
  });
  const [error, setError] = useState('');

  const toggleSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (form.skills.length === 0) {
      setError('Please select at least one way you can help.');
      return;
    }
    registerVolunteer(form);
    navigate('volunteer-dashboard');
  };

  return (
    <div>
      <PageHeader
        badge="Module 3 · Volunteer Onboarding"
        title="Register as a Community Volunteer"
        subtitle="Help neighbors with hospital transport, medicine deliveries, or elderly care check-ins."
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-7"
        >
          <div className="flex items-center gap-2.5">
            <UserPlus className="h-5 w-5 text-[#0D9488]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              {tr('Volunteer Registration')}
            </h2>
          </div>

          <FormAlert message={error} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Aarav Joshi"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Mobile Number *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">City *</label>
              <select
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Availability</label>
              <select
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              >
                <option>Weekdays &amp; Weekends</option>
                <option>Evenings &amp; Weekends</option>
                <option>Emergency On-Call</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Assistance Areas *</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((skill) => {
                const active = form.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-[#0D9488] bg-teal-50 text-[#0F766E]'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {active ? '✓ ' : ''}{skill}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
          >
            <HeartHandshake className="h-4 w-4" />
            Complete Registration &amp; Open Volunteer Hub
          </button>
        </form>

        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#0F766E]">
              <ShieldCheck className="h-5 w-5" />
              <h3 className="font-display text-base font-bold text-slate-900">
                Active Sample Volunteers ({volunteers.length})
              </h3>
            </div>
            <div className="mt-4 space-y-3">
              {volunteers.map((v) => (
                <div key={v.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{v.name}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {v.location}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600">{v.skills.join(' · ')}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{v.availability}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
