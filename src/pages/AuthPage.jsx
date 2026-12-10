import { useState } from 'react';
import { HeartHandshake, KeyRound, PhoneCall, ShieldCheck, UserPlus } from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function AuthPage() {
  const { currentUser, loginDemoUser, navigate, tr } = useHealthStore();
  const [tab, setTab] = useState('login');
  const [role, setRole] = useState(currentUser?.role === 'volunteer' ? 'volunteer' : 'patient');
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [relativeName, setRelativeName] = useState(currentUser?.relativeName || '');
  const [relativePhone, setRelativePhone] = useState(currentUser?.relativePhone || '');
  const [location, setLocation] = useState(currentUser?.location || LOCATIONS[0]);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (tab === 'register' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || password.length < 4) {
      setError('Please enter a valid email and a demo password (at least 4 characters).');
      return;
    }
    if (role === 'patient' && relativePhone.replace(/\D/g, '').length < 10) {
      setError(
        'Please enter a valid 10-digit emergency relative mobile number for Patient SOS alerts.'
      );
      return;
    }
    loginDemoUser({ name, email, phone, relativeName, relativePhone, location, role });
    navigate(role === 'volunteer' ? 'volunteer-dashboard' : 'user-dashboard');
  };

  return (
    <div>
      <PageHeader
        badge="Role-Based Demo Access"
        title="Sign In or Create Demo Account"
        subtitle="Sign in as a Patient / Family user or Community Volunteer using frontend demo authentication."
      />

      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${
                tab === 'login' ? 'bg-[#0B5ED7] text-white' : 'text-slate-600'
              }`}
            >
              <KeyRound className="h-4 w-4" /> {tr('Sign In (Demo)')}
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${
                tab === 'register' ? 'bg-[#0B5ED7] text-white' : 'text-slate-600'
              }`}
            >
              <UserPlus className="h-4 w-4" /> {tr('Register (Demo)')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <FormAlert message={error} />

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Account Role')}</label>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole('patient')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    role === 'patient'
                      ? 'border-[#0B5ED7] bg-blue-50 text-[#0B5ED7]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {tr('Patient')}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('volunteer')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    role === 'volunteer'
                      ? 'border-[#0D9488] bg-teal-50 text-[#0F766E]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <HeartHandshake className="h-3.5 w-3.5" /> {tr('Volunteer')}
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('Full Name *')}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Suresh Kulkarni"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('City')}</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>{tr(loc)}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Email Address *')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Mobile Number *')}</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98220 44110"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            )}

            {/* Patient-Only Emergency Relative Number Input */}
            {role === 'patient' && (
              <div className="rounded-2xl border border-red-200/80 bg-red-50/55 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-red-700">
                  <PhoneCall className="h-4 w-4 shrink-0" />
                  <span>{tr('Emergency Relative Contact (Patient Only)')}</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  {tr('Used when you press the Patient Emergency SOS button alongside Ambulance (108) & Police (112).')}
                </p>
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
                      className="mt-1 w-full rounded-xl border border-red-200 bg-white px-3 py-2 text-sm outline-none focus:border-red-500"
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
                      className="mt-1 w-full rounded-xl border border-red-200 bg-white px-3 py-2 text-sm outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Password (Demo) *')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="4+"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0B5ED7] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#094BB0]"
            >
              {tab === 'login' ? tr('Sign In (Demo)') : tr('Register (Demo)')}
            </button>
          </form>

          <p className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50/80 p-3 text-[11px] text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9488]" />
            Simulated frontend authentication only. Real backend auth can be connected later without changing the UI.
          </p>
        </div>
      </div>
    </div>
  );
}
