import {
  Activity,
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Droplets,
  HeartHandshake,
  PhoneCall,
  Search,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import { useHealthStore } from '../hooks/useHealthStore';

export default function HomePage() {
  const {
    navigate,
    roleView,
    doctors,
    donors,
    appointments,
    volunteerTasks,
    setEmergencyModalOpen,
    setAiChatOpen,
    tr,
  } = useHealthStore();
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate('find-doctor', { search: heroSearch.trim() });
  };

  const modules = [
    {
      title: 'Healthcare & Appointments',
      desc: 'Browse verified hospitals, clinics, and specialists by city and department. Pick an open slot and confirm your visit in seconds.',
      icon: CalendarCheck,
      color: 'bg-blue-50 text-[#0B5ED7] ring-blue-100',
      cta: 'Find a Doctor',
      page: 'find-doctor',
    },
    {
      title: 'Blood & Medical Assistance',
      desc: 'Submit urgent blood or medicine assistance requests, match with registered donors by blood group & city, and track status live.',
      icon: Droplets,
      color: 'bg-red-50 text-red-600 ring-red-100',
      cta: 'Request / Find Donors',
      page: 'find-donors',
    },
    {
      title: 'Community & Volunteer Support',
      desc: 'Request hospital transportation, medical supplies, or elderly care. Volunteers accept tasks and update progress from pickup to completion.',
      icon: HeartHandshake,
      color: 'bg-teal-50 text-[#0D9488] ring-teal-100',
      cta: 'Community Support',
      page: 'community-support',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Find Care & Book a Slot',
      desc: 'Search hospitals, clinics, and doctors by specialization and city, then reserve an available consultation slot.',
    },
    {
      num: '02',
      title: 'Request Medical or Practical Aid',
      desc: 'Need blood, medicines, or wheelchair transport to the clinic? Submit a connected request in one straightforward form.',
    },
    {
      num: '03',
      title: 'Providers & Volunteers Respond',
      desc: 'Verified blood banks, donors, and community volunteers accept tasks and update progress transparently on your dashboard.',
    },
  ];

  const whyUs = [
    {
      title: 'Clarity Over Complexity',
      desc: 'Plain language, visible status indicators, and zero confusing medical jargon.',
      icon: Sparkles,
    },
    {
      title: 'Connected Care Journey',
      desc: 'Doctor appointments link seamlessly with hospital transport and medicine assistance.',
      icon: Activity,
    },
    {
      title: 'Transparent Role Views',
      desc: 'Switch effortlessly between Patient view and Doctor view anytime.',
      icon: Users,
    },
    {
      title: 'Safe & Responsible Scope',
      desc: 'Built strictly to coordinate healthcare access and human welfare — never medical diagnosis.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="glass-matte relative overflow-hidden border-x-0 border-t-0">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-[#0F766E] ring-1 ring-teal-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              {tr('Trusted Healthcare & Human Welfare Coordination')}
            </span>

            <h1 className="mt-5 font-display text-4xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {tr('Accessible Healthcare,')}{' '}
              <span className="text-[#0B5ED7]">{tr('Blood Aid')}</span> {tr('&')}{' '}
              <span className="text-[#0D9488]">{tr('Community Support')}</span> {tr('in One Place.')}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {tr('Find doctors and clinics, book appointment slots, match with blood donors or medicine providers, and coordinate volunteer transport or elderly care — with clear status tracking at every step.')}
            </p>

            {/* Quick Search */}
            <form
              onSubmit={handleHeroSearch}
              className="glass-card mt-7 flex flex-col gap-2.5 rounded-2xl p-2 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={tr('Search doctor, specialization (Cardiology), or city (Pune)...')}
                  className="w-full rounded-xl bg-white/85 py-2.5 pr-4 pl-10 text-sm outline-none ring-1 ring-slate-200/80 focus:ring-[#0B5ED7]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#094BB0]"
              >
                {tr('Find Care')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {roleView === 'doctor' ? (
                <button
                  type="button"
                  onClick={() => navigate('doctor-dashboard')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
                >
                  <Stethoscope className="h-4 w-4" />
                  {tr('Set My Available Slots')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('book-appointment')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {tr('Book Appointment')}
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('blood-donation')}
                className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-white/90"
              >
                <Droplets className="h-4 w-4 text-red-600" />
                {tr('Request Blood / Medicine')}
              </button>
              <button
                type="button"
                onClick={() => navigate('volunteer-register')}
                className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-white/90"
              >
                {tr('Join as Volunteer')}
              </button>
              {roleView !== 'doctor' && (
                <>
                  <button
                    type="button"
                    onClick={() => setEmergencyModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-red-700"
                  >
                    <Siren className="h-4 w-4" />
                    {tr('Emergency SOS')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiChatOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B5ED7] to-[#0D9488] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:opacity-95"
                  >
                    <Bot className="h-4 w-4" />
                    {tr('24×7 AI First-Aid')}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Healthcare Visual Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-5">
              {/* Custom Healthcare Illustration Header */}
              <div className="flex items-center justify-between rounded-2xl bg-[#0B5ED7]/95 p-5 text-white backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-blue-100 uppercase">
                    {tr('Live Care Coordination (Demo)')}
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold">
                    {tr('Patient → Aid → Volunteer')}
                  </p>
                  <p className="mt-1 text-xs text-blue-100/90">
                    {tr('End-to-end connected assistance workflow')}
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-sm ring-1 ring-white/40">
                  <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Vitality emblem" className="h-11 w-11 object-contain" />
                </div>
              </div>

              {/* Mini Vitality Heartbeat & Ventilator Waveform Monitor (Glass Matte) */}
              <div className="glass-inset mt-3.5 overflow-hidden rounded-2xl p-3">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="inline-flex items-center gap-1.5 text-[#0B5ED7]">
                    <span className="vitality-pulse h-2 w-2 rounded-full bg-emerald-500" />
                    VITALITY MONITOR · ECG 72 BPM
                  </span>
                  <span className="text-[#0D9488]">VENT · 16 /min</span>
                </div>
                <div className="relative mt-2 h-10 w-full overflow-hidden rounded-xl bg-white/45 backdrop-blur-md">
                  <svg viewBox="0 0 660 50" preserveAspectRatio="none" className="vitality-wave-fast h-full w-[200%]">
                    <polyline
                      points="0,28 24,28 30,24 36,28 46,28 50,33 56,7 62,43 68,28 80,28 90,21 102,28 165,28 189,28 195,24 201,28 211,28 215,33 221,7 227,43 233,28 245,28 255,21 267,28 330,28 354,28 360,24 366,28 376,28 380,33 386,7 392,43 398,28 410,28 420,21 432,28 495,28 519,28 525,24 531,28 541,28 545,33 551,7 557,43 563,28 575,28 585,21 597,28 660,28"
                      fill="none"
                      stroke="#0B5ED7"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-3.5 space-y-3">
                <div className="glass-card flex items-center justify-between rounded-2xl p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B5ED7]">
                      <CalendarCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{tr('1. OPD Appointment Confirmed')}</p>
                      <p className="text-[11px] text-slate-500">Dr. Ananya Deshmukh · 11:00 AM–12:00 PM</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0B5ED7]">
                    {tr('Confirmed')}
                  </span>
                </div>

                <div className="glass-card flex items-center justify-between rounded-2xl p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <Droplets className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{tr('2. O+ Blood Donor Matched')}</p>
                      <p className="text-[11px] text-slate-500">Aditya Joshi · Sahyadri Blood Bank</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                    {tr('Matched')}
                  </span>
                </div>

                <div className="glass-card flex items-center justify-between rounded-2xl p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                      <HeartHandshake className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{tr('3. Volunteer Transport Active')}</p>
                      <p className="text-[11px] text-slate-500">Wheelchair pickup at 10:15 AM</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    {tr('Active')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Compulsory Service Modules */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B5ED7] uppercase">
            {tr('Core Platform Services')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
            {tr('Three Connected Pillars of Support')}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600">
            {tr('Designed so patients, families, donors, and volunteers can coordinate care quickly without friction.')}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${m.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{tr(m.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tr(m.desc)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(m.page)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5ED7] hover:underline"
                >
                  {tr(m.cta)} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="glass-matte border-x-0 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              {tr('How Vitality Connects Everything')}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {tr('From finding a doctor to arranging blood support and volunteer transport.')}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="glass-card rounded-2xl p-6">
                <span className="font-display text-3xl font-extrabold text-[#0D9488]">{s.num}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{tr(s.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tr(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488] uppercase">
              {tr('Sample Medical Directory')}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {tr('Featured Specialists')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('find-doctor')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5ED7] hover:underline"
          >
            {tr('Find a Doctor')} ({doctors.length}) <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.slice(0, 3).map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      </section>

      {/* Why Choose Us + Demo Community Impact Stats */}
      <section className="glass-matte border-x-0 border-b-0 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-extrabold text-slate-900">
                {tr('Built for Clarity, Trust & Real Human Support')}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {tr('When a family faces a medical need, clarity matters as much as speed. Vitality unifies appointments, donor lookup, and neighborhood help without clutter.')}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {whyUs.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="glass-card rounded-2xl p-4">
                      <Icon className="h-5 w-5 text-[#0B5ED7]" />
                      <h3 className="mt-2.5 text-sm font-bold text-slate-900">{tr(item.title)}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{tr(item.desc)}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-slate-900 p-7 text-white shadow-xl sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    {tr('Demo Community Impact Figures')}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold">
                  {tr('Sample Network Overview')}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {tr('Live counts reflect the simulated sample records and your interactive actions in this session.')}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-slate-300">{tr('Sample Hospitals & Clinics')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-white">6</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-slate-300">{tr('Registered Demo Donors')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-emerald-300">
                      {donors.length}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-slate-300">{tr('Demo Appointments Tracked')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-sky-300">
                      {appointments.length}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-slate-300">{tr('Volunteer Tasks Listed')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-teal-300">
                      {volunteerTasks.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Assistance CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#0B5ED7] px-6 py-10 text-white shadow-lg sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              <PhoneCall className="h-3.5 w-3.5" />
              {tr('Urgent Blood, Transport, or Medical Support?')}
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              {tr('Submit an Assistance Request or Find Matching Donors Right Now')}
            </h2>
            <p className="mt-2 text-xs text-blue-100 sm:text-sm">
              {tr('Emergency Helpline (India): 108 / 112')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            {roleView !== 'doctor' && (
              <button
                type="button"
                onClick={() => setAiChatOpen(true)}
                className="cta-light-btn inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#0B5ED7] shadow-xs transition hover:bg-blue-50"
              >
                <Bot className="h-4 w-4" />
                {tr('24×7 AI First-Aid Chat')}
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('blood-donation')}
              className="cta-light-btn rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B5ED7] shadow-xs transition hover:bg-blue-50"
            >
              {tr('Request Blood Aid')}
            </button>
            <button
              type="button"
              onClick={() => navigate('community-support')}
              className="rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
            >
              {tr('Request Volunteer Help')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
