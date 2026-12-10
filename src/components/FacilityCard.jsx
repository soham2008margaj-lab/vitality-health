import { Building2, MapPin, Phone, ShieldAlert, Star } from 'lucide-react';
import { useHealthStore } from '../hooks/useHealthStore';

export default function FacilityCard({ facility }) {
  const { navigate, roleView, tr } = useHealthStore();

  return (
    <div className="glass-card flex flex-col justify-between rounded-2xl p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              facility.type === 'Hospital'
                ? 'bg-blue-50 text-[#0B5ED7] ring-1 ring-blue-200'
                : 'bg-teal-50 text-[#0D9488] ring-1 ring-teal-200'
            }`}
          >
            {tr(facility.type)}
          </span>
          <div className="flex items-center gap-2">
            {facility.emergency24x7 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                <ShieldAlert className="h-3 w-3" /> {tr('24/7 Emergency')}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              {facility.rating}
            </span>
          </div>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{facility.name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{facility.description}</p>

        <div className="mt-4 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
            <span>{facility.address}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{facility.phone}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{facility.beds} Beds / Rooms · {facility.location}</span>
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {facility.departments.map((dept) => (
            <span
              key={dept}
              className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
            >
              {dept}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex gap-2.5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => navigate('find-doctor', { location: facility.location })}
          className="flex-1 rounded-xl bg-[#0B5ED7] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#094BB0]"
        >
          {tr('Find a Doctor')} · {tr(facility.location)}
        </button>
        {roleView !== 'doctor' && (
          <button
            type="button"
            onClick={() => navigate('book-appointment')}
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
          >
            {tr('Book')}
          </button>
        )}
      </div>
    </div>
  );
}
