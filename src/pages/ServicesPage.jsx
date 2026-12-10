import { ArrowRight, Building2, CalendarCheck, Droplets, HeartHandshake, Pill, Stethoscope } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useHealthStore } from '../hooks/useHealthStore';

export default function ServicesPage() {
  const { navigate, roleView, tr } = useHealthStore();

  const cards = [
    {
      title: 'Hospitals & Clinics Directory',
      desc: 'Explore verified partner hospitals and neighborhood clinics with emergency availability and departments.',
      icon: Building2,
      page: 'hospitals',
      btn: 'Browse Facilities',
    },
    {
      title: 'Doctor Directory & Slots',
      desc: 'Filter specialists by city and department, view profiles, and inspect open 1-hour appointment slots.',
      icon: Stethoscope,
      page: 'find-doctor',
      btn: 'Find a Doctor',
    },
    roleView === 'doctor'
      ? {
          title: 'Doctor Availability & Lunch Schedule',
          desc: 'Publish your 1-hour consultation slots, lunch break, and available appointment hours in Doctor Hub.',
          icon: CalendarCheck,
          page: 'doctor-dashboard',
          btn: 'Open Doctor Availability Hub',
        }
      : {
          title: 'Appointment Booking & Status',
          desc: 'Book a simulated consultation, receive confirmation, and optionally link volunteer transport.',
          icon: CalendarCheck,
          page: 'book-appointment',
          btn: 'Book Appointment',
        },
    {
      title: 'Blood Requests & Donor Lookup',
      desc: 'Post blood needs and filter matching donors by blood group (A+, O-, B-, etc.) and location.',
      icon: Droplets,
      page: 'find-donors',
      btn: 'Find Blood Donors',
    },
    {
      title: 'Medicine & Medical Assistance',
      desc: 'Submit prescription or equipment aid requests and match with local pharmacies and welfare trusts.',
      icon: Pill,
      page: 'medical-assistance',
      btn: 'Request Medical Aid',
    },
    {
      title: 'Community & Volunteer Care',
      desc: 'Request hospital transport, medical supplies, or elderly care — or register as a volunteer to help.',
      icon: HeartHandshake,
      page: 'community-support',
      btn: 'Open Community Support',
    },
  ];

  return (
    <div>
      <PageHeader
        badge="All Modules"
        title="Healthcare & Human Welfare Services"
        subtitle="Select any service below to explore sample listings, submit requests, or track live demo status updates."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0B5ED7]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-slate-900">{tr(c.title)}</h2>
                  <p className="mt-2 text-sm text-slate-600">{tr(c.desc)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(c.page)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5ED7] hover:underline"
                >
                  {tr(c.btn)} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
