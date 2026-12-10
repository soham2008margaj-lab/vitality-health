import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, PhoneCall, Send } from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import { useHealthStore } from '../hooks/useHealthStore';

export default function ContactPage() {
  const { submitContactMessage, contactMessages, tr } = useHealthStore();
  const [form, setForm] = useState({ name: '', email: '', topic: 'Appointment Help', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }
    const saved = submitContactMessage(form);
    setSubmitted(saved);
    setForm({ name: '', email: '', topic: 'Appointment Help', message: '' });
  };

  return (
    <div>
      <PageHeader
        badge="Help & Coordination Desk"
        title="Contact Vitality"
        subtitle="Reach out for hospital onboarding, blood donor network coordination, or volunteer support questions."
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">{tr('Support Channels')}</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 text-[#0B5ED7]" />
                <div>
                  <p className="font-bold text-slate-900">24/7 Care Coordination Desk (Demo)</p>
                  <p className="text-xs text-slate-500">+91 1800 000 1080 · Medical Emergencies: 108 / 112</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#0D9488]" />
                <div>
                  <p className="font-bold text-slate-900">Email Support</p>
                  <p className="text-xs text-slate-500">helpdesk@vitality-demo.org</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#0B5ED7]" />
                <div>
                  <p className="font-bold text-slate-900">Community Hub</p>
                  <p className="text-xs text-slate-500">Deccan Gymkhana, Pune, Maharashtra 411004</p>
                </div>
              </div>
            </div>
          </div>

          {contactMessages.length > 0 && (
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs font-bold text-slate-500 uppercase">Recent Demo Messages ({contactMessages.length})</p>
              <div className="mt-3 space-y-2">
                {contactMessages.slice(0, 3).map((m) => (
                  <div key={m.id} className="rounded-xl bg-slate-50 p-3 text-xs">
                    <p className="font-bold text-slate-900">{m.topic} — {m.name}</p>
                    <p className="mt-0.5 truncate text-slate-600">{m.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">{tr('Send a Message (Demo Simulation)')}</h2>
          <p className="mt-1 text-xs text-slate-500">
            Messages are stored locally in this demo to preview form handling.
          </p>

          {submitted && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Demo submission recorded ({submitted.id})</p>
                <p className="mt-0.5">Thank you, {submitted.name}. No real email was dispatched in frontend demo mode.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <FormAlert message={error} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Full Name *')}</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Email Address *')}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Topic')}</label>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              >
                <option>Appointment Help</option>
                <option>Blood Request Coordination</option>
                <option>Volunteer Onboarding</option>
                <option>Hospital / Clinic Partnership</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Message *')}</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can our coordination desk help?"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B5ED7] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#094BB0]"
            >
              <Send className="h-4 w-4" />
              {tr('Submit Demo Inquiry')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
