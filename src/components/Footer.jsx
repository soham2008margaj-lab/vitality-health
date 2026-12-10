import { PhoneCall, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useHealthStore } from '../hooks/useHealthStore';

export default function Footer() {
  const { navigate, resetAllDemoData, tr } = useHealthStore();

  return (
    <footer className="border-t border-slate-800/80 bg-slate-900/92 text-slate-300 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo light />
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {tr('Vitality connects patients, hospitals, verified blood donors, and community volunteers through one clear, accessible coordination portal.')}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-300 ring-1 ring-red-500/30">
              <PhoneCall className="h-4 w-4 shrink-0" />
              <span>{tr('Emergency Helpline (India): 108 / 112')}</span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">{tr('Healthcare & Doctors')}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><button type="button" onClick={() => navigate('services')} className="hover:text-white">{tr('Healthcare Services')}</button></li>
              <li><button type="button" onClick={() => navigate('hospitals')} className="hover:text-white">{tr('Hospitals & Clinics')}</button></li>
              <li><button type="button" onClick={() => navigate('find-doctor')} className="hover:text-white">{tr('Find a Doctor')}</button></li>
              <li><button type="button" onClick={() => navigate('book-appointment')} className="hover:text-white">{tr('Book Appointment')}</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">{tr('Blood & Community')}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><button type="button" onClick={() => navigate('blood-donation')} className="hover:text-white">{tr('Blood Donation Request')}</button></li>
              <li><button type="button" onClick={() => navigate('find-donors')} className="hover:text-white">{tr('Find Blood Donors')}</button></li>
              <li><button type="button" onClick={() => navigate('medical-assistance')} className="hover:text-white">{tr('Medicine & Medical Aid')}</button></li>
              <li><button type="button" onClick={() => navigate('community-support')} className="hover:text-white">{tr('Community Support')}</button></li>
              <li><button type="button" onClick={() => navigate('volunteer-register')} className="hover:text-white">{tr('Volunteer Registration')}</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">{tr('Portals & Info')}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><button type="button" onClick={() => navigate('user-dashboard')} className="hover:text-white">{tr('User Dashboard')}</button></li>
              <li><button type="button" onClick={() => navigate('doctor-dashboard')} className="hover:text-white">{tr('Doctor Hub')}</button></li>
              <li><button type="button" onClick={() => navigate('volunteer-dashboard')} className="hover:text-white">{tr('Volunteer Dashboard')}</button></li>
              <li><button type="button" onClick={() => navigate('about')} className="hover:text-white">{tr('About Us')}</button></li>
              <li><button type="button" onClick={() => navigate('contact')} className="hover:text-white">{tr('Contact Us')}</button></li>
              <li><button type="button" onClick={() => navigate('auth')} className="hover:text-white">{tr('Login / Register')}</button></li>
            </ul>
            <button
              type="button"
              onClick={resetAllDemoData}
              className="mt-4 rounded-lg border border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-slate-800"
            >
              {tr('Reset Demo Data')}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>
              <strong>{tr('Medical Disclaimer:')}</strong>{' '}
              {tr('Vitality coordinates healthcare information and volunteer support using demo data. It does not diagnose conditions or provide medical advice.')}
            </span>
          </div>
          <span className="shrink-0">© {new Date().getFullYear()} Vitality {tr('(Frontend Demo)')}</span>
        </div>
      </div>
    </footer>
  );
}
