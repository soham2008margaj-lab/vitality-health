import { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coffee,
  Droplets,
  FileCheck2,
  Fingerprint,
  HeartHandshake,
  LogOut,
  Mail,
  Phone,
  Save,
  Slash,
} from 'lucide-react';
import DoctorApprovalPanel from '../components/DoctorApprovalPanel';
import DoctorLoginCard from '../components/DoctorLoginCard';
import EmptyState from '../components/EmptyState';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useHealthStore } from '../hooks/useHealthStore';
import { formatHour, generateHourlySchedule } from '../utils/slotGenerator';

const START_HOURS = Array.from({ length: 10 }, (_, i) => i + 7); // 07:00 AM .. 04:00 PM
const END_HOURS = Array.from({ length: 13 }, (_, i) => i + 10); // 10:00 AM .. 10:00 PM
const LUNCH_HOURS = Array.from({ length: 7 }, (_, i) => i + 11); // 11:00 AM .. 05:00 PM

export default function DoctorDashboardPage() {
  const {
    doctors,
    doctorSession,
    appointments,
    medicalRequests,
    updateAppointmentStatus,
    updateMedicalRequestStatus,
    updateDoctorSchedule,
    logoutDoctorSession,
    navigate,
    tr,
  } = useHealthStore();

  const loggedDoctor = useMemo(
    () => doctors.find((d) => d.id === doctorSession?.doctorId) || doctors[0],
    [doctors, doctorSession?.doctorId]
  );

  const [shiftForm, setShiftForm] = useState(
    loggedDoctor?.schedule || {
      startHour: 9,
      endHour: 17,
      hasLunch: true,
      lunchStartHour: 13,
      lunchEndHour: 14,
      blockedHours: [],
    }
  );
  const [scheduleError, setScheduleError] = useState('');
  const [scheduleSavedMsg, setScheduleSavedMsg] = useState('');

  useEffect(() => {
    if (loggedDoctor?.schedule) {
      setShiftForm({
        ...loggedDoctor.schedule,
        blockedHours: loggedDoctor.schedule.blockedHours || [],
      });
      setScheduleError('');
      setScheduleSavedMsg('');
    }
  }, [loggedDoctor?.id]);

  const previewSchedule = useMemo(() => generateHourlySchedule(shiftForm), [shiftForm]);
  const totalShiftHours = Math.max(0, Number(shiftForm.endHour) - Number(shiftForm.startHour));

  const toggleSlotAvailability = (hour) => {
    setShiftForm((prev) => {
      const current = prev.blockedHours || [];
      const exists = current.includes(hour);
      return {
        ...prev,
        blockedHours: exists ? current.filter((h) => h !== hour) : [...current, hour],
      };
    });
    setScheduleSavedMsg('');
  };

  // Show Doctor Login strictly inside the Doctor Section when not yet verified
  if (!doctorSession?.verified) {
    return (
      <div>
        <PageHeader
          badge="Doctor Section · Login & Verification"
          title="Doctor Login & Credential Verification"
          subtitle="Verify your name, email, phone OTP, Aadhaar, Medical Certificate number, and real certificate file to manage your available 1-hour slots."
        />
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <DoctorLoginCard />
        </div>
      </div>
    );
  }

  const myAppointments = appointments.filter((a) => a.doctorId === loggedDoctor.id);
  const pendingApprovalCount = appointments.filter((a) => a.status === 'Pending Approval').length;
  const activeVisitCount = myAppointments.filter((a) =>
    ['Confirmed', 'Accepted'].includes(a.status)
  ).length;
  const completedCount = myAppointments.filter((a) => a.status === 'Completed').length;
  const pendingAidCount = medicalRequests.filter((r) => r.status !== 'Fulfilled').length;

  const handleSaveSchedule = (e) => {
    e.preventDefault();
    setScheduleError('');
    setScheduleSavedMsg('');
    const res = updateDoctorSchedule(loggedDoctor.id, shiftForm);
    if (!res.ok) {
      setScheduleError(res.error);
      return;
    }
    setScheduleSavedMsg(
      `Published ${res.slots.length} available 1-hour slot(s) for ${loggedDoctor.name}${
        shiftForm.hasLunch ? ` (Lunch: ${previewSchedule.lunchLabel})` : ' (No lunch break)'
      }.`
    );
  };

  return (
    <div>
      <PageHeader
        badge="Verified Doctor View"
        title={`${doctorSession.name} — Doctor Availability Hub`}
        subtitle="Set the exact 1-hour times you are available for appointments, configure lunch breaks, and manage scheduled patient consultations."
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('volunteer-dashboard')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-white"
            >
              <HeartHandshake className="h-3.5 w-3.5 text-[#0D9488]" /> {tr('Volunteer Hub')}
            </button>
            <button
              type="button"
              onClick={logoutDoctorSession}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/80 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" /> {tr('Doctor Sign Out')}
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Verified Doctor Credential Summary */}
        <div className="glass-panel flex flex-col justify-between gap-3 rounded-2xl border-emerald-200/80 p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800 ring-1 ring-emerald-200">
              <BadgeCheck className="h-4 w-4 text-emerald-600" />
              All Credentials Verified
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
              <Mail className="h-3.5 w-3.5 text-[#0B5ED7]" />
              {doctorSession.email}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
              <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
              {doctorSession.phone} (OTP ✓)
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
              <Fingerprint className="h-3.5 w-3.5 text-[#0D9488]" />
              Aadhaar •••• {doctorSession.aadhaarLast4} (✓)
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
              <FileCheck2 className="h-3.5 w-3.5 text-[#0B5ED7]" />
              {doctorSession.certificateNumber} · {doctorSession.certificateFileName}
            </span>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>Pending (30m SLA)</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-amber-700">
              {pendingApprovalCount}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>Open 1-Hour Slots</span>
              <Clock className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#0D9488]">
              {loggedDoctor.slots.length}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>Accepted Visits</span>
              <CalendarCheck className="h-4 w-4 text-[#0B5ED7]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {activeVisitCount}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">{completedCount} completed</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>Open Blood / Med Requests</span>
              <Droplets className="h-4 w-4 text-red-600" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {pendingAidCount}
            </p>
          </div>
        </div>

        {/* 30-Minute Doctor Accept / Reject Appointment Panel */}
        <DoctorApprovalPanel doctorId={loggedDoctor.id} />

        {/* Doctor-Side 1-Hour Availability & Lunch Time Builder */}
        <section className="glass-panel rounded-2xl p-6">
          <div className="border-b border-slate-200/70 pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-[#0F766E] ring-1 ring-teal-200">
              <Clock className="h-3.5 w-3.5" />
              {tr('Set Available Consultation Times (1-Hour Slots)')}
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
              {tr('Create Total Time Slots & Lunch Break')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Configure your total hours and lunch time, and click any 1-hour slot on the right to toggle it Available or Unavailable.
            </p>
          </div>

          <form onSubmit={handleSaveSchedule} className="mt-5 grid gap-6 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-4 lg:col-span-5">
              <FormAlert message={scheduleError} />
              <FormAlert tone="success" message={scheduleSavedMsg} />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    {tr('Available From')}
                  </label>
                  <select
                    value={shiftForm.startHour}
                    onChange={(e) =>
                      setShiftForm((prev) => ({ ...prev, startHour: Number(e.target.value) }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-xs font-bold outline-none focus:border-[#0B5ED7]"
                  >
                    {START_HOURS.map((h) => (
                      <option key={h} value={h}>
                        {formatHour(h)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    {tr('Available Until')}
                  </label>
                  <select
                    value={shiftForm.endHour}
                    onChange={(e) =>
                      setShiftForm((prev) => ({ ...prev, endHour: Number(e.target.value) }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-xs font-bold outline-none focus:border-[#0B5ED7]"
                  >
                    {END_HOURS.map((h) => (
                      <option key={h} value={h}>
                        {formatHour(h)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="glass-inset rounded-2xl p-4">
                <label className="flex cursor-pointer items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-800">
                    <Coffee className="h-4 w-4 text-amber-600" />
                    {tr('Doctor Lunch Break')}
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(shiftForm.hasLunch)}
                    onChange={(e) =>
                      setShiftForm((prev) => ({ ...prev, hasLunch: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#0D9488]"
                  />
                </label>

                {shiftForm.hasLunch && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600">
                        {tr('Lunch Start')}
                      </label>
                      <select
                        value={shiftForm.lunchStartHour}
                        onChange={(e) => {
                          const nextStart = Number(e.target.value);
                          setShiftForm((prev) => ({
                            ...prev,
                            lunchStartHour: nextStart,
                            lunchEndHour:
                              prev.lunchEndHour <= nextStart ? nextStart + 1 : prev.lunchEndHour,
                          }));
                        }}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#0D9488]"
                      >
                        {LUNCH_HOURS.slice(0, -1).map((h) => (
                          <option key={h} value={h}>
                            {formatHour(h)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600">
                        {tr('Lunch End')}
                      </label>
                      <select
                        value={shiftForm.lunchEndHour}
                        onChange={(e) =>
                          setShiftForm((prev) => ({
                            ...prev,
                            lunchEndHour: Number(e.target.value),
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#0D9488]"
                      >
                        {LUNCH_HOURS.slice(1).map((h) => (
                          <option key={h} value={h}>
                            {formatHour(h)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
              >
                <Save className="h-4 w-4" />
                {tr('Save 1-Hour Slots & Lunch Time')}
              </button>
            </div>

            {/* Right Interactive 1-Hour Slot Availability Preview */}
            <div className="glass-card rounded-2xl p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Click Any 1-Hour Slot to Toggle Available / Unavailable
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Total Shift: {totalShiftHours} hr(s) · Open for Patients:{' '}
                    <strong className="text-[#0B5ED7]">{previewSchedule.slots.length}</strong>
                  </p>
                </div>
                {shiftForm.hasLunch && previewSchedule.lunchLabel !== 'None' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                    <Coffee className="h-3 w-3" /> Lunch: {previewSchedule.lunchLabel}
                  </span>
                )}
              </div>

              {previewSchedule.timeline.length === 0 ? (
                <p className="mt-4 text-xs text-red-600">
                  End Time must be later than Start Time to generate 1-hour slots.
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {previewSchedule.timeline.map((item) => {
                    if (item.isLunch) {
                      return (
                        <div
                          key={item.label}
                          className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/85 px-2.5 py-2.5 text-[11px] font-bold text-amber-800"
                        >
                          <Coffee className="h-3.5 w-3.5 shrink-0" />
                          <span>Lunch · {item.label}</span>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => toggleSlotAvailability(item.startHour)}
                        title={item.isBlocked ? 'Click to mark Available' : 'Click to block this hour'}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-[11px] font-bold transition ${
                          item.isBlocked
                            ? 'border-slate-200 bg-slate-100/80 text-slate-400 line-through hover:border-slate-300'
                            : 'border-blue-200/80 bg-blue-50/75 text-[#0B5ED7] hover:border-[#0B5ED7] hover:bg-blue-100/70'
                        }`}
                      >
                        {item.isBlocked ? (
                          <Slash className="h-3 w-3 shrink-0" />
                        ) : (
                          <Clock className="h-3 w-3 shrink-0" />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </form>
        </section>

        {/* Doctor's Patient Appointment Queue (Status Updates Only — No Booking) */}
        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            My Scheduled Patient Appointments ({myAppointments.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Review consultations booked by patients in your available 1-hour slots and mark visits completed.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {myAppointments.length === 0 ? (
              <div className="md:col-span-2">
                <EmptyState
                  icon={CalendarCheck}
                  title="No patient appointments booked yet"
                  subtitle="Patients can book into the 1-hour slots you published above from Patient View."
                />
              </div>
            ) : (
              myAppointments.map((apt) => (
                <div key={apt.id} className="glass-card flex flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500">
                        {apt.id} · {apt.date} at {apt.slot}
                      </span>
                      <StatusBadge status={apt.status} />
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                      Patient: {apt.patientName}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Phone: {apt.patientPhone} · Note: {apt.reason}
                    </p>
                    {apt.paidAmount && (
                      <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                        Fee: ₹{apt.paidAmount} · {apt.paymentStatus || 'Paid (Demo)'}
                      </p>
                    )}
                  </div>

                  {['Confirmed', 'Accepted'].includes(apt.status) && (
                    <div className="mt-4 flex gap-2 border-t border-slate-200/70 pt-3">
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                        className="flex-1 rounded-xl bg-[#0D9488] py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
                      >
                        Mark Completed
                      </button>
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                        className="rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-white"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Clinical Blood & Medical Aid Coordination */}
        <section className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-red-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Blood &amp; Medical Aid Coordination ({medicalRequests.length})
            </h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {medicalRequests.map((req) => (
              <div key={req.id} className="glass-card rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500">{req.id} · {req.type}</span>
                  <StatusBadge status={req.status} />
                </div>
                <h3 className="mt-2 font-display text-sm font-bold text-slate-900">{req.title}</h3>
                <p className="mt-1 text-xs text-slate-600">
                  {req.hospitalName} ({req.location})
                </p>
                <p className="mt-1.5 text-[11px] font-semibold text-[#0F766E]">
                  {req.matchedProvider}
                </p>
                {req.status !== 'Fulfilled' && (
                  <div className="mt-3 flex gap-2 border-t border-slate-200/70 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        updateMedicalRequestStatus(req.id, 'Dispatched', `Approved by ${doctorSession.name}`)
                      }
                      className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#0B5ED7] hover:bg-blue-100"
                    >
                      Approve / Dispatch
                    </button>
                    <button
                      type="button"
                      onClick={() => updateMedicalRequestStatus(req.id, 'Fulfilled')}
                      className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      Fulfilled
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
