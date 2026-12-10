import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ToastBanner from '../components/ToastBanner';
import VitalityWaveformBg from '../components/VitalityWaveformBg';
import EmergencySosModal from '../components/EmergencySosModal';

export default function MainLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Animated Heartbeat & Ventilator Waveforms under Frosted Glass Matte Effect */}
      <VitalityWaveformBg />

      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <EmergencySosModal />
      <ToastBanner />
    </div>
  );
}
