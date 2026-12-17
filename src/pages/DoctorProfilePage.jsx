import { useMemo, useState } from 'react';
import { ArrowLeft, Building2, CalendarCheck, Clock, Coffee, Languages, MapPin, Star, Stethoscope } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useHealthStore } from '../hooks/useHealthStore';
import { getFeeTierLabel } from '../utils/doctorFee';
import { generateHourlySchedule } from '../utils/slotGenerator';

export default function DoctorProfilePage() {
  const { doctors, facilities, appointments, pageParams, navigate, roleView, tr } = useHealthStore();
  const doctor = doctors.find((d) => d.id === pageParams?.doctorId) || doctors[0];
  const facility = facilities.find((f) => f.id === doctor.facilityId);

  const scheduleInfo = useMemo(
    () =>
      doctor?.schedule
        ? generateHourlySchedule(doctor.schedule)
        : {
            slots: doctor.slots,
            timeline: doctor.slots.map((label) => ({ label, isLunch: false })),
            lunchLabel: 'None',
          },
    [doctor]
  );

  const [selectedDate, setSelectedDate] = useState('2026-12-10');
  const [selectedSlot, setSelectedSlot] = useState(doctor.slots[0]);

  const bookedSlots = appointments
    .filter(
      (a) =>
        a.doctorId === doctor.id &&
        a.date === selectedDate &&
        !['Cancelled', 'Rejected', 'Expired'].includes(a.status)
    )
    .map((a) => a.slot);

  const initials = doctor.name
    .replace(/^Dr\.\s*/i, '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <div>
      <PageHeader
        badge="Module 1 · Doctor Profile"
        title={doctor.name}
        subtitle={`${doctor.specialization} · ${doctor.qualification} · ${doctor.facilityName}`}
        actions={
          <button
            type="button"
            onClick={() => navigate('find-doctor')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {tr('Find a Doctor')}
          </button>
        }
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Profile Info */}
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B5ED7] to-[#0D9488] font-display text-xl font-extrabold text-white">
                  {initials}
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">{doctor.name}</h2>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#0B5ED7]">
                    <Stethoscope className="h-4 w-4" />
                    {doctor.specialization}
                  </p>
                  <p className="text-xs text-slate-500">
                    {doctor.qualification} · {doctor.experienceYears} years experience
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                {doctor.rating} / 5.0
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-700">{doctor.bio}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <p className="font-semibold text-slate-500">Hospital / Clinic</p>
                <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900">
                  <Building2 className="h-4 w-4 text-[#0D9488]" />
                  {doctor.facilityName}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <p className="font-semibold text-slate-500">City &amp; Consultation Fee ({doctor.rating}★)</p>
                <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900">
                  <MapPin className="h-4 w-4 text-[#0B5ED7]" />
                  {tr(doctor.location)} · ₹{doctor.fee} ({tr(getFeeTierLabel(doctor.rating))})
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs sm:col-span-2">
                <p className="font-semibold text-slate-500">Languages Spoken</p>
                <p className="mt-1 flex items-center gap-1.5 font-bold text-slate-900">
                  <Languages className="h-4 w-4 text-[#0D9488]" />
                  {doctor.languages.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {facility && (
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-slate-900">Facility Details</h3>
              <p className="mt-1 text-xs text-slate-600">{facility.address}</p>
              <p className="mt-2 text-xs text-slate-500">{facility.description}</p>
            </div>
          )}
        </div>

        {/* Right Slot Picker */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">Select Appointment Slot</h3>
            <p className="mt-1 text-xs text-slate-500">
              Choose a date and available time slot to proceed to booking confirmation.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700">Appointment Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-[#0B5ED7]" />
                  {tr('Choose 1-Hour Time Slot *')}
                </label>
                {scheduleInfo.lunchLabel !== 'None' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                    <Coffee className="h-3 w-3" /> {tr('Lunch')}: {scheduleInfo.lunchLabel}
                  </span>
                )}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {scheduleInfo.timeline.map((item) => {
                  if (item.isLunch) {
                    return (
                      <div
                        key={item.label}
                        className="flex cursor-not-allowed items-center justify-center gap-1 rounded-xl border border-amber-200 bg-amber-50/75 px-2.5 py-2 text-[11px] font-bold text-amber-800"
                      >
                        <Coffee className="h-3 w-3 shrink-0" />
                        <span>Lunch · {item.label}</span>
                      </div>
                    );
                  }
                  if (item.isBlocked) {
                    return null;
                  }
                  const slot = item.label;
                  const isTaken = bookedSlots.includes(slot);
                  const isActive = selectedSlot === slot && !isTaken;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isTaken}
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                        isTaken
                          ? 'cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400 line-through'
                          : isActive
                            ? 'border-[#0B5ED7] bg-[#0B5ED7] text-white'
                            : 'border-slate-200 bg-white/85 text-slate-700 hover:border-[#0B5ED7]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {roleView === 'doctor' ? (
              <button
                type="button"
                onClick={() => navigate('doctor-dashboard')}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
              >
                <Clock className="h-4 w-4" />
                {tr('Set Available Consultation Times (1-Hour Slots)')}
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  navigate('book-appointment', {
                    doctorId: doctor.id,
                    date: selectedDate,
                    slot: bookedSlots.includes(selectedSlot) ? '' : selectedSlot,
                  })
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
              >
                <CalendarCheck className="h-4 w-4" />
                {tr('Book Appointment')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
