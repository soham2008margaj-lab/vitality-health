import { useState } from 'react';
import {
  ChevronDown,
  Globe,
  HeartHandshake,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Siren,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { LANGUAGES } from '../i18n/translations';
import { useHealthStore } from '../hooks/useHealthStore';

export default function Navbar() {
  const {
    currentPage,
    navigate,
    roleView,
    switchRoleView,
    currentUser,
    doctorSession,
    language,
    setLanguage,
    darkMode,
    toggleDarkMode,
    setEmergencyModalOpen,
    tr,
  } = useHealthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [quickSearch, setQuickSearch] = useState('');

  const isDoctorMode = roleView === 'doctor';

  const navGroups = [
    {
      id: 'care',
      label: 'Healthcare',
      items: [
        { id: 'services', label: 'Healthcare Services' },
        { id: 'hospitals', label: 'Hospitals & Clinics' },
        { id: 'find-doctor', label: 'Find a Doctor' },
        ...(!isDoctorMode ? [{ id: 'book-appointment', label: 'Book Appointment' }] : []),
      ],
    },
    {
      id: 'aid',
      label: 'Blood & Aid',
      items: [
        { id: 'medical-assistance', label: 'Medical Assistance' },
        { id: 'blood-donation', label: 'Blood Donation Request' },
        { id: 'find-donors', label: 'Find Blood Donors' },
      ],
    },
    {
      id: 'community',
      label: 'Community',
      items: [
        { id: 'community-support', label: 'Community Support' },
        { id: 'volunteer-register', label: 'Volunteer Registration' },
        { id: 'volunteer-dashboard', label: 'Volunteer Dashboard' },
        { id: 'about', label: 'About Us' },
        { id: 'contact', label: 'Contact Us' },
      ],
    },
  ];

  const handleNav = (page) => {
    navigate(page);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    navigate('find-doctor', { search: quickSearch.trim() });
    setQuickSearch('');
    setMobileOpen(false);
  };

  return (
    <header className="glass-matte sticky top-0 z-40 border-x-0 border-t-0">
      {/* Top Trust, Language & Role Bar */}
      <div className="border-b border-slate-100 bg-slate-900 px-4 py-2 text-xs text-slate-300 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <span className="font-medium">
            {tr('Demo Coordination Portal · Sample data only (not a medical diagnosis service)')}
          </span>

          <div className="flex flex-wrap items-center gap-4">
            {/* Language Selector: English / Hindi / Marathi */}
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-teal-400" />
              <div className="inline-flex rounded-lg bg-slate-800 p-0.5" role="group" aria-label={tr('Language')}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition ${
                      language === lang.code
                        ? 'bg-teal-500 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {lang.native}
                  </button>
                ))}
              </div>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? tr('Light Mode') : tr('Dark Mode')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 ring-1 ring-slate-700 transition hover:bg-slate-700"
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span>{tr('Light')}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-sky-300" />
                  <span>{tr('Dark')}</span>
                </>
              )}
            </button>

            {/* Active Role View */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-slate-400">{tr('Active View:')}</span>
              <div className="inline-flex rounded-lg bg-slate-800 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    switchRoleView('patient');
                    if (currentPage === 'doctor-dashboard') navigate('user-dashboard');
                  }}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    roleView === 'patient'
                      ? 'bg-[#0B5ED7] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tr('Patient')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    switchRoleView('doctor');
                    navigate('doctor-dashboard');
                  }}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    roleView === 'doctor'
                      ? 'bg-[#0D9488] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tr('Doctor')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-left focus:outline-none"
        >
          <BrandLogo size="lg" />
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1.5 lg:flex">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition ${
              currentPage === 'home'
                ? 'bg-blue-50 text-[#0B5ED7]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {tr('Home')}
          </button>

          {navGroups.map((group) => {
            const activeInGroup = group.items.some((it) => it.id === currentPage);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === group.id ? null : group.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition ${
                    activeInGroup
                      ? 'bg-blue-50 text-[#0B5ED7]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tr(group.label)}
                  <ChevronDown className="h-4 w-4" />
                </button>

                {openMenu === group.id && (
                  <div className="absolute top-full left-0 z-50 w-64 pt-1">
                    <div className="rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur-lg">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNav(item.id)}
                          className={`block w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                            currentPage === item.id
                              ? 'bg-blue-50 text-[#0B5ED7]'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B5ED7]'
                          }`}
                        >
                          {tr(item.label)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              handleNav(
                roleView === 'doctor'
                  ? 'doctor-dashboard'
                  : roleView === 'volunteer'
                    ? 'volunteer-dashboard'
                    : 'user-dashboard'
              )
            }
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition ${
              currentPage === 'user-dashboard' ||
              currentPage === 'doctor-dashboard' ||
              currentPage === 'volunteer-dashboard'
                ? 'bg-teal-50 text-[#0D9488]'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="h-4.5 w-4.5" />
            {roleView === 'doctor'
              ? tr('Doctor Hub')
              : roleView === 'volunteer'
                ? tr('Volunteer Hub')
                : tr('My Dashboard')}
          </button>
        </nav>

        {/* Search + Auth CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <form onSubmit={handleQuickSearch} className="relative">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder={tr('Search doctor / city...')}
              aria-label={tr('Search doctors, specialization, city...')}
              className="w-48 rounded-xl border border-slate-200 bg-white/80 py-2.5 pr-3.5 pl-10 text-sm outline-none transition focus:w-56 focus:border-[#0B5ED7] focus:bg-white"
            />
          </form>

          {isDoctorMode ? (
            <button
              type="button"
              onClick={() => handleNav('doctor-dashboard')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
            >
              {doctorSession?.verified ? tr('Set Availability') : tr('Doctor Login')}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-white"
              >
                <UserCheck className="h-4 w-4 text-[#0D9488]" />
                {currentUser?.name?.split(' ')[0] || tr('Login')}
              </button>

              <button
                type="button"
                onClick={() => handleNav('book-appointment')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B5ED7] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#094BB0]"
              >
                {tr('Book Care')}
              </button>

              <button
                type="button"
                onClick={() => setEmergencyModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-red-700"
              >
                <Siren className="h-4 w-4" />
                {tr('Emergency')}
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle mobile navigation"
          className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <form onSubmit={handleQuickSearch} className="relative mb-4">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder={tr('Search doctors, specialization, city...')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-sm outline-none focus:border-[#0B5ED7]"
            />
          </form>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleNav('user-dashboard')}
                className="flex items-center justify-center gap-1 rounded-xl bg-blue-50 px-2.5 py-2.5 text-xs font-bold text-[#0B5ED7]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" /> {tr('Patient Hub')}
              </button>
              <button
                type="button"
                onClick={() => handleNav('doctor-dashboard')}
                className="flex items-center justify-center gap-1 rounded-xl bg-teal-50 px-2.5 py-2.5 text-xs font-bold text-[#0D9488]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" /> {tr('Doctor Hub')}
              </button>
              <button
                type="button"
                onClick={() => handleNav('volunteer-dashboard')}
                className="flex items-center justify-center gap-1 rounded-xl bg-emerald-50 px-2.5 py-2.5 text-xs font-bold text-emerald-700"
              >
                <HeartHandshake className="h-3.5 w-3.5" /> {tr('Volunteer')}
              </button>
            </div>

            {navGroups.map((g) => (
              <div key={g.id}>
                <p className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  {tr(g.label)}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {g.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`rounded-xl px-3 py-2 text-left text-xs font-semibold ${
                        currentPage === item.id
                          ? 'bg-blue-50 text-[#0B5ED7]'
                          : 'bg-slate-50 text-slate-700'
                      }`}
                    >
                      {tr(item.label)}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-2 border-t border-slate-100 pt-3">
              {isDoctorMode ? (
                <button
                  type="button"
                  onClick={() => handleNav('doctor-dashboard')}
                  className="flex-1 rounded-xl bg-[#0D9488] py-2.5 text-xs font-bold text-white"
                >
                  {doctorSession?.verified ? tr('Set Availability (Doctor Hub)') : tr('Doctor Login & Verify')}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleNav('auth')}
                    className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
                  >
                    {tr('Login / Register')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('book-appointment')}
                    className="flex-1 rounded-xl bg-[#0B5ED7] py-2.5 text-xs font-bold text-white"
                  >
                    {tr('Book Appointment')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setEmergencyModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-red-600 px-3 py-2.5 text-xs font-extrabold text-white"
                  >
                    <Siren className="h-3.5 w-3.5" /> SOS
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
