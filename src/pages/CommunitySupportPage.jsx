import { useMemo, useState } from 'react';
import { Ambulance, CheckCircle2, HeartHandshake, PackagePlus, Send, Users } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

const CATEGORIES = [
  { id: 'Hospital Transportation', icon: Ambulance, desc: 'Wheelchair rides & OPD drop-offs' },
  { id: 'Medical Supplies', icon: PackagePlus, desc: 'Oxygen, crutches, & home kits' },
  { id: 'Elderly Care', icon: Users, desc: 'Check-ins, pillbox & companion care' },
];

export default function CommunitySupportPage() {
  const { currentUser, volunteerTasks, submitVolunteerRequest, navigate, tr } = useHealthStore();
  const [form, setForm] = useState({
    category: 'Hospital Transportation',
    title: '',
    requesterName: currentUser?.name || '',
    contactPhone: currentUser?.phone || '',
    location: currentUser?.location || LOCATIONS[0],
    address: '',
    scheduledFor: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [createdTask, setCreatedTask] = useState(null);
  const [viewTab, setViewTab] = useState('active');
  const [catFilter, setCatFilter] = useState('All');

  const activeTasks = useMemo(
    () =>
      volunteerTasks.filter(
        (t) => t.status !== 'Completed' && (catFilter === 'All' || t.category === catFilter)
      ),
    [volunteerTasks, catFilter]
  );

  const completedTasks = useMemo(
    () =>
      volunteerTasks.filter(
        (t) => t.status === 'Completed' && (catFilter === 'All' || t.category === catFilter)
      ),
    [volunteerTasks, catFilter]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 4) {
      setError('Please enter a short description of the help needed.');
      return;
    }
    if (form.requesterName.trim().length < 2 || form.contactPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter requester name and a valid 10-digit phone number.');
      return;
    }
    if (form.address.trim().length < 4) {
      setError('Please provide pickup / visit location details.');
      return;
    }
    const res = submitVolunteerRequest(form);
    if (res.ok) {
      setCreatedTask(res.task);
      setForm((prev) => ({ ...prev, title: '', address: '', scheduledFor: '', notes: '' }));
    }
  };

  const shownList = viewTab === 'active' ? activeTasks : completedTasks;

  return (
    <div>
      <PageHeader
        badge="Module 3 · Community Support"
        title="Community & Volunteer Assistance"
        subtitle="Request practical help such as hospital transportation, medical supplies, or elderly care — tracked through completion."
        actions={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate('volunteer-register')}
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {tr('Volunteer Registration')}
            </button>
            <button
              type="button"
              onClick={() => navigate('volunteer-dashboard')}
              className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
            >
              {tr('Volunteer Dashboard')}
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Quick Selectors */}
        <div className="grid gap-4 sm:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const selected = form.category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setForm({ ...form, category: c.id })}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left backdrop-blur-md transition ${
                  selected
                    ? 'border-[#0D9488] bg-teal-50/75 ring-1 ring-[#0D9488]'
                    : 'glass-card hover:border-teal-200'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-[#0F766E]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">{tr(c.id)}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{c.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Request Help Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="h-5 w-5 text-[#0D9488]" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                {tr('Request Practical Assistance')}
              </h2>
            </div>

            <FormAlert message={error} />
            {createdTask && (
              <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Task <strong>{createdTask.id}</strong> posted! Switch to the Volunteer Dashboard to accept and update it.
                </span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700">Support Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.id}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Request Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Ride to hospital OPD or walker delivery"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Requester Name *</label>
                <input
                  type="text"
                  value={form.requesterName}
                  onChange={(e) => setForm({ ...form, requesterName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Contact Phone *</label>
                <input
                  type="tel"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">City</label>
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
                <label className="block text-xs font-semibold text-slate-700">Preferred Time</label>
                <input
                  type="text"
                  value={form.scheduledFor}
                  onChange={(e) => setForm({ ...form, scheduledFor: e.target.value })}
                  placeholder="e.g., Tomorrow 10:00 AM"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Pickup / Visit Address *</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Street, landmark, or hospital route"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Special Instructions</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Wheelchair access, medicine list, etc."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0D9488]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3 text-sm font-bold text-white transition hover:bg-[#0F766E]"
            >
              <Send className="h-4 w-4" />
              {tr('Post Support Request (Demo)')}
            </button>
          </form>

          {/* Active & Completed Requests */}
          <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setViewTab('active')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    viewTab === 'active' ? 'bg-[#0D9488] text-white' : 'text-slate-600'
                  }`}
                >
                  Active Assistance ({activeTasks.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab('completed')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    viewTab === 'completed' ? 'bg-[#0B5ED7] text-white' : 'text-slate-600'
                  }`}
                >
                  Completed ({completedTasks.length})
                </button>
              </div>

              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold outline-none"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.id}</option>
                ))}
              </select>
            </div>

            <div className="mt-4 space-y-3">
              {shownList.length === 0 ? (
                <EmptyState
                  icon={HeartHandshake}
                  title={`No ${viewTab} assistance requests`}
                  subtitle="Submit a request on the left or switch tabs."
                />
              ) : (
                shownList.map((task) => (
                  <div key={task.id} className="glass-card rounded-2xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E] ring-1 ring-teal-200">
                        {task.category}
                      </span>
                      <StatusBadge status={task.status} />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-slate-900">
                      {task.id} · {task.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {task.address} ({task.location}) · {task.scheduledFor}
                    </p>
                    <p className="mt-2 rounded-lg bg-white px-3 py-2 text-xs text-slate-700 ring-1 ring-slate-200/70">
                      <strong>Progress:</strong> {task.progressNote}
                      {task.assignedVolunteer && ` · Volunteer: ${task.assignedVolunteer}`}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
