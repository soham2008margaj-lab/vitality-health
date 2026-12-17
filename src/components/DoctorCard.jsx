import { Building2, CalendarCheck, MapPin, Star, Stethoscope } from 'lucide-react';
import { useHealthStore } from '../hooks/useHealthStore';
import { getFeeTierLabel } from '../utils/doctorFee';

export default function DoctorCard({ doctor }) {
  const { navigate, roleView, tr } = useHealthStore();
  const initials = doctor.name
    .replace(/^Dr\.\s*/i, '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="glass-card flex flex-col justify-between rounded-2xl p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B5ED7] to-[#0D9488] font-display text-base font-extrabold text-white shadow-xs">
              {initials}
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">{doctor.name}</h3>
              <p className="flex items-center gap-1 text-xs font-semibold text-[#0B5ED7]">
                <Stethoscope className="h-3.5 w-3.5" />
                {tr(doctor.specialization)}
              </p>
              <p className="text-[11px] text-slate-500">
                {doctor.qualification} · {doctor.experienceYears} yrs exp.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            {doctor.rating}
          </span>
        </div>

        <div className="mt-4 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
            <span className="truncate">{doctor.facilityName}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>
              {tr(doctor.location)} · <strong className="text-[#0B5ED7]">₹{doctor.fee}</strong> ({tr(getFeeTierLabel(doctor.rating))})
            </span>
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {doctor.slots.slice(0, 2).map((slot) => (
            <span
              key={slot}
              className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700"
            >
              {slot}
            </span>
          ))}
          {doctor.slots.length > 2 && (
            <span className="rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-semibold text-[#0B5ED7]">
              +{doctor.slots.length - 2} slots (1h)
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => navigate('doctor-profile', { doctorId: doctor.id })}
          className={`rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 ${
            roleView === 'doctor' ? 'col-span-2' : ''
          }`}
        >
          {tr('View Profile & 1h Slots')}
        </button>
        {roleView !== 'doctor' && (
          <button
            type="button"
            onClick={() => navigate('book-appointment', { doctorId: doctor.id })}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B5ED7] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#094BB0]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            {tr('Book Slot')}
          </button>
        )}
      </div>
    </div>
  );
}
