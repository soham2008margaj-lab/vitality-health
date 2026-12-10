import { useMemo, useState } from 'react';
import { Building2, Search } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import FacilityCard from '../components/FacilityCard';
import PageHeader from '../components/PageHeader';
import { LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function HospitalsClinicsPage() {
  const { facilities, navigate, tr } = useHealthStore();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [emergencyOnly, setEmergencyOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return facilities.filter((f) => {
      const matchSearch =
        f.name.toLowerCase().includes(q) ||
        f.departments.some((d) => d.toLowerCase().includes(q)) ||
        f.address.toLowerCase().includes(q);
      const matchType = typeFilter === 'All' || f.type === typeFilter;
      const matchLoc = locationFilter === 'All' || f.location === locationFilter;
      const matchEmerg = !emergencyOnly || f.emergency24x7;
      return matchSearch && matchType && matchLoc && matchEmerg;
    });
  }, [facilities, search, typeFilter, locationFilter, emergencyOnly]);

  return (
    <div>
      <PageHeader
        badge="Module 1 · Sample Facilities"
        title="Hospitals & Community Clinics"
        subtitle="Browse partner hospitals and neighborhood clinics by city, department, and 24/7 emergency support."
        actions={
            <button
              type="button"
              onClick={() => navigate('find-doctor')}
              className="rounded-xl bg-[#0B5ED7] px-4 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
            >
              {tr('Find a Doctor')}
            </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="glass-panel flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hospital, clinic, or department..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[#0B5ED7] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              {['All', 'Hospital', 'Clinic'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    typeFilter === t ? 'bg-[#0B5ED7] text-white' : 'text-slate-600'
                  }`}
                >
                  {tr(t)}
                </button>
              ))}
            </div>

            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-[#0B5ED7]"
            >
              <option value="All">{tr('All Cities')}</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{tr(loc)}</option>
              ))}
            </select>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={emergencyOnly}
                onChange={(e) => setEmergencyOnly(e.target.checked)}
                className="accent-[#0B5ED7]"
              />
              {tr('24/7 Emergency')}
            </label>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No matching hospitals or clinics"
            subtitle="Try clearing your filters to view all sample medical facilities."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setTypeFilter('All');
              setLocationFilter('All');
              setEmergencyOnly(false);
            }}
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((fac) => (
              <FacilityCard key={fac.id} facility={fac} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
