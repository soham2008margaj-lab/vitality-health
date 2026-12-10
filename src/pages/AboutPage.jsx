import { HeartHandshake, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useHealthStore } from '../hooks/useHealthStore';

export default function AboutPage() {
  const { navigate, tr } = useHealthStore();

  return (
    <div>
      <PageHeader
        badge="About Vitality"
        title="Connecting Patients, Care Providers & Community Volunteers"
        subtitle="Built for Track 03 – Healthcare & Human Welfare to make finding doctors, medical aid, blood donors, and practical support effortless."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-card rounded-2xl p-6">
            <Stethoscope className="h-6 w-6 text-[#0B5ED7]" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900">{tr('Clear Care Discovery')}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {tr('Families can browse hospitals, clinics, and doctors by specialty and city, inspect open slots, and confirm appointments without navigating fragmented portals.')}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <HeartHandshake className="h-6 w-6 text-[#0D9488]" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900">{tr('Practical Human Welfare')}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {tr('Beyond clinic visits, Vitality coordinates blood donor matching, medicine access, hospital transportation, and elderly care support through community volunteers.')}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <Users className="h-6 w-6 text-[#0B5ED7]" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900">{tr('Transparent Role Views')}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {tr('Switch effortlessly between Patient view and Doctor view anytime.')}
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-2xl border-teal-200/80 bg-teal-50/55 p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E]" />
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Responsible Scope &amp; Demo Simulation Notice
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                Vitality is designed solely to coordinate healthcare information, appointment
                scheduling, donor matching, and volunteer logistics. It does <strong>not</strong>{' '}
                diagnose medical conditions or offer clinical advice. All hospitals, doctors, donors,
                and requests shown in this frontend build are sample demo records stored locally in
                your browser.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="rounded-xl bg-[#0B5ED7] px-4 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
                >
                  {tr('Healthcare Services')}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  {tr('Contact Us')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
