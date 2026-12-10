import { useEffect, useMemo, useState } from 'react';
import { Search, Stethoscope } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { LOCATIONS, SPECIALIZATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function FindDoctorPage() {
  const { doctors, pageParams, navigate, tr } = useHealthStore();
  const [search, setSearch] = useState(pageParams?.search || '');
  const [specFilter, setSpecFilter] = useState(pageParams?.specialization || 'All');
  const [locFilter, setLocFilter] = useState(pageParams?.location || 'All');
  const [availFilter, setAvailFilter] = useState('All');

  useEffect(() => {
    if (pageParams?.search !== undefined) setSearch(pageParams.search);
    if (pageParams?.location) setLocFilter(pageParams.location);
    if (pageParams?.specialization) setSpecFilter(pageParams.specialization);
  }, [pageParams]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return doctors.filter((doc) => {
      const matchQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialization.toLowerCase().includes(q) ||
        doc.location.toLowerCase().includes(q) ||
        doc.facilityName.toLowerCase().includes(q);
      const matchSpec = specFilter === 'All' || doc.specialization === specFilter;
      const matchLoc = locFilter === 'All' || doc.location === locFilter;
      const matchAvail = availFilter === 'All' || doc.availability === availFilter;
      return matchQuery && matchSpec && matchLoc && matchAvail;
    });
  }, [doctors, search, specFilter, locFilter, availFilter]);

  return (
    <div>
      <PageHeader
        badge="Module 1 · Doctor Directory"
        title="Find a Doctor & Check Open Slots"
        subtitle="Filter specialists by specialization, city, and availability, then view profiles or book an appointment slot."
        actions={
          <button
            type="button"
            onClick={() => navigate('hospitals')}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {tr('Browse Hospitals & Clinics')}
          </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="glass-panel grid gap-3 rounded-2xl p-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr('Search doctor / city...')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[#0B5ED7] focus:bg-white"
            />
          </div>
          <select
            value={specFilter}
            onChange={(e) => setSpecFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#0B5ED7] md:col-span-3"
          >
            <option value="All">{tr('All Specializations')}</option>
            {SPECIALIZATIONS.map((s) => (
              <option key={s} value={s}>{tr(s)}</option>
            ))}
          </select>
          <select
            value={locFilter}
            onChange={(e) => setLocFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#0B5ED7] md:col-span-2"
          >
            <option value="All">{tr('All Cities')}</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{tr(l)}</option>
            ))}
          </select>
          <select
            value={availFilter}
            onChange={(e) => setAvailFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#0B5ED7] md:col-span-2"
          >
            <option value="All">{tr('Any Day')}</option>
            <option value="Today">{tr('Available Today')}</option>
            <option value="Tomorrow">{tr('Available Tomorrow')}</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Stethoscope}
            title="No doctors match these filters"
            subtitle="Try clearing your search or choosing another city/specialization."
            actionLabel="Show All Doctors"
            onAction={() => {
              setSearch('');
              setSpecFilter('All');
              setLocFilter('All');
              setAvailFilter('All');
            }}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
