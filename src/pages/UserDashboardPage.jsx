import { CalendarCheck, Droplets, HeartHandshake, PhoneCall, PlusCircle, Siren } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useHealthStore } from '../hooks/useHealthStore';

export default function UserDashboardPage() {
  const {
    currentUser,
    appointments,
    medicalRequests,
    volunteerTasks,
    emergencyAlerts,
    setEmergencyModalOpen,
    updateAppointmentStatus,
    navigate,
    tr,
  } = useHealthStore();

  return (
    <div>
      <PageHeader
        badge="Patient & Family View"
        title={`Welcome, ${currentUser?.name || 'Patient'}`}
        subtitle="Track your doctor appointments, blood & medicine assistance requests, and community volunteer tasks in one place."
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('book-appointment')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B5ED7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
            >
              <PlusCircle className="h-3.5 w-3.5" /> {tr('Book Appointment')}
            </button>
            <button
              type="button"
              onClick={() => navigate('blood-donation')}
              className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
            >
              {tr('Blood & Aid')}
            </button>
            <button
              type="button"
              onClick={() => navigate('community-support')}
              className="rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
            >
              {tr('Request Volunteer Help')}
            </button>
            <button
              type="button"
              onClick={() => setEmergencyModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-red-700"
            >
              <Siren className="h-3.5 w-3.5" /> {tr('Emergency SOS')}
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{tr('Appointments')}</span>
              <CalendarCheck className="h-4 w-4 text-[#0B5ED7]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {appointments.length}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{tr('Blood & Medical Requests')}</span>
              <Droplets className="h-4 w-4 text-red-600" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {medicalRequests.length}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{tr('Community Support Tasks')}</span>
              <HeartHandshake className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {volunteerTasks.length}
            </p>
          </div>
        </div>

        {/* Emergency Relative & SOS Log */}
        <div className="glass-panel rounded-2xl border-red-200/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                <Siren className="h-5 w-5 text-red-600" />
                {tr('Emergency SOS & Relative Contact')}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                {tr('Registered Relative')}:{' '}
                <strong>{currentUser?.relativeName || tr('Family Relative')}</strong> (
                {currentUser?.relativePhone || tr('Not set — update on Patient Login')})
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate('auth')}
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-white"
              >
                {tr('Update Relative Number')}
              </button>
              <button
                type="button"
                onClick={() => setEmergencyModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <PhoneCall className="h-3.5 w-3.5" /> {tr('Trigger Emergency SOS')}
              </button>
            </div>
          </div>

          {emergencyAlerts.length > 0 && (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {emergencyAlerts.slice(0, 4).map((al) => (
                <div key={al.id} className="glass-card rounded-xl border-red-200/70 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-red-700">{al.id} · {tr(al.location)}</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {tr('Notified (Demo)')}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-700">{al.note}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {al.recipients.map((r) => (
                      <span
                        key={r.type}
                        className="rounded-lg bg-white/85 px-2 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200"
                      >
                        {tr(r.type)}: {r.target}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 1. Appointments */}
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {tr('My Healthcare Appointments')}
            </h2>
            <button
              type="button"
              onClick={() => navigate('find-doctor')}
              className="text-xs font-bold text-[#0B5ED7] hover:underline"
            >
              + {tr('Find a Doctor')}
            </button>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {appointments.map((apt) => (
              <div key={apt.id} className="glass-card rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{apt.id}</span>
                  <StatusBadge status={apt.status} />
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900">{apt.doctorName}</h3>
                <p className="text-xs font-semibold text-[#0B5ED7]">
                  {apt.specialization} · {apt.facilityName}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {apt.date} at {apt.slot} · {apt.reason}
                </p>
                {apt.paidAmount && (
                  <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                    ₹{apt.paidAmount} · {apt.paymentStatus || 'Paid (Demo)'}
                    {apt.transactionId ? ` · ${apt.transactionId}` : ''}
                  </p>
                )}
                {apt.decisionNote && (
                  <p className="mt-1 text-[11px] font-medium text-[#0F766E]">
                    Update: {apt.decisionNote}
                  </p>
                )}
                {['Pending Approval', 'Confirmed', 'Accepted'].includes(apt.status) && (
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Blood & Medical Requests */}
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {tr('Medical & Blood Assistance Status')}
            </h2>
            <button
              type="button"
              onClick={() => navigate('medical-assistance')}
              className="text-xs font-bold text-[#0B5ED7] hover:underline"
            >
              + New Request
            </button>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {medicalRequests.map((req) => (
              <div key={req.id} className="glass-card rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{req.id}</span>
                  <StatusBadge status={req.status} />
                </div>
                <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900">{req.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{req.hospitalName} ({req.location})</p>
                <p className="mt-2 text-[11px] font-semibold text-[#0F766E]">
                  {req.matchedProvider}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Community Volunteer Help */}
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {tr('Community Support & Volunteer Progress')}
            </h2>
            <button
              type="button"
              onClick={() => navigate('community-support')}
              className="text-xs font-bold text-[#0D9488] hover:underline"
            >
              + Request Help
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {volunteerTasks.map((task) => (
              <div
                key={task.id}
                className="glass-card flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">{task.id}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#0F766E] ring-1 ring-teal-200">
                      {task.category}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900">{task.title}</h3>
                  <p className="text-xs text-slate-600">{task.progressNote}</p>
                </div>
                <StatusBadge status={task.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
