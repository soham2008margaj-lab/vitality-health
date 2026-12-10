import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Droplets, MapPin, Phone, Search } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { BLOOD_GROUPS, LOCATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

export default function FindBloodDonorsPage() {
  const { donors, providers, currentUser, pageParams, submitMedicalRequest, navigate, tr } = useHealthStore();
  const [groupFilter, setGroupFilter] = useState(pageParams?.bloodGroup || 'All');
  const [locFilter, setLocFilter] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (pageParams?.bloodGroup) setGroupFilter(pageParams.bloodGroup);
  }, [pageParams]);

  const filteredDonors = useMemo(() => {
    const q = search.toLowerCase();
    return donors.filter((d) => {
      const matchGroup = groupFilter === 'All' || d.bloodGroup === groupFilter;
      const matchLoc = locFilter === 'All' || d.location === locFilter;
      const matchAvail = !availableOnly || d.available;
      const matchSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q);
      return matchGroup && matchLoc && matchAvail && matchSearch;
    });
  }, [donors, groupFilter, locFilter, availableOnly, search]);

  const handleRequestDonor = (donor) => {
    submitMedicalRequest({
      type: 'Blood Request',
      title: `1 Unit ${donor.bloodGroup} Blood Request`,
      bloodGroup: donor.bloodGroup,
      units: 1,
      location: donor.location,
      hospitalName: `${donor.location} Partner Medical Center`,
      patientName: currentUser?.name || 'Patient Family',
      contactPhone: currentUser?.phone || '+91 98220 44110',
      urgency: 'Urgent',
      notes: `Direct donor outreach to ${donor.name} (${donor.area})`,
    });
    navigate('user-dashboard');
  };

  return (
    <div>
      <PageHeader
        badge="Module 2 · Blood Donor Directory"
        title="Find Registered Blood Donors"
        subtitle="Filter sample donors by blood group, city, and availability — or post a new blood request."
        actions={
          <button
            type="button"
            onClick={() => navigate('blood-donation')}
            className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
          >
            Post Blood Request
          </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="glass-panel grid gap-3 rounded-2xl p-4 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search donor name or area..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[#0B5ED7] focus:bg-white"
            />
          </div>

          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold outline-none focus:border-[#0B5ED7] md:col-span-3"
          >
            <option value="All">{tr('All Blood Groups')}</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>

          <select
            value={locFilter}
            onChange={(e) => setLocFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#0B5ED7] md:col-span-3"
          >
            <option value="All">{tr('All Cities')}</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{tr(l)}</option>
            ))}
          </select>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 md:col-span-2">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="accent-[#0D9488]"
            />
            Available Only
          </label>
        </div>

        {/* Donor Cards */}
        {filteredDonors.length === 0 ? (
          <EmptyState
            icon={Droplets}
            title="No matching donors found"
            subtitle="Try broadening your blood group or location filters, or check our blood bank providers below."
            actionLabel="Show All Donors"
            onAction={() => {
              setGroupFilter('All');
              setLocFilter('All');
              setAvailableOnly(false);
              setSearch('');
            }}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDonors.map((donor) => (
              <div
                key={donor.id}
                className="glass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 font-display text-base font-extrabold text-red-700 ring-1 ring-red-100">
                      {donor.bloodGroup}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        donor.available
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {donor.available ? tr('Available') : tr('Resting')}
                    </span>
                  </div>

                  <h3 className="mt-3 flex items-center gap-1.5 font-display text-base font-bold text-slate-900">
                    {donor.name}
                    {donor.verified && <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />}
                  </h3>

                  <div className="mt-2 space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {donor.area}, {donor.location}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {donor.phoneMasked}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {donor.donationsCount} donations · Last: {donor.lastDonated}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!donor.available}
                  onClick={() => handleRequestDonor(donor)}
                  className="mt-4 w-full rounded-xl bg-[#0B5ED7] py-2 text-xs font-bold text-white transition hover:bg-[#094BB0] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >
                  {donor.available ? 'Send Demo Match Request' : 'Currently Resting'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Blood Bank Partners */}
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Registered Blood Banks &amp; Aid Centers
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {providers
              .filter((p) => p.category === 'Blood Bank')
              .map((bank) => (
                <div key={bank.id} className="glass-card rounded-xl p-4 text-xs">
                  <p className="font-bold text-slate-900">{bank.name}</p>
                  <p className="mt-1 text-slate-600">{bank.location} · {bank.hours}</p>
                  <p className="mt-1 font-semibold text-[#0B5ED7]">{bank.contact}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
