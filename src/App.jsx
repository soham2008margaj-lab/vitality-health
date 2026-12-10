import { useState } from 'react';
import IntroVideoOverlay from './components/IntroVideoOverlay';
import MainLayout from './layouts/MainLayout';
import { HealthStoreProvider, useHealthStore } from './hooks/useHealthStore';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import HospitalsClinicsPage from './pages/HospitalsClinicsPage';
import FindDoctorPage from './pages/FindDoctorPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import MedicalAssistancePage from './pages/MedicalAssistancePage';
import BloodDonationPage from './pages/BloodDonationPage';
import FindBloodDonorsPage from './pages/FindBloodDonorsPage';
import CommunitySupportPage from './pages/CommunitySupportPage';
import VolunteerRegistrationPage from './pages/VolunteerRegistrationPage';
import UserDashboardPage from './pages/UserDashboardPage';
import DoctorDashboardPage from './pages/DoctorDashboardPage';
import VolunteerDashboardPage from './pages/VolunteerDashboardPage';
import ContactPage from './pages/ContactPage';
import AuthPage from './pages/AuthPage';

function PageRouter() {
  const { currentPage } = useHealthStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'hospitals':
        return <HospitalsClinicsPage />;
      case 'find-doctor':
        return <FindDoctorPage />;
      case 'doctor-profile':
        return <DoctorProfilePage />;
      case 'book-appointment':
        return <BookAppointmentPage />;
      case 'medical-assistance':
        return <MedicalAssistancePage />;
      case 'blood-donation':
        return <BloodDonationPage />;
      case 'find-donors':
        return <FindBloodDonorsPage />;
      case 'community-support':
        return <CommunitySupportPage />;
      case 'volunteer-register':
        return <VolunteerRegistrationPage />;
      case 'user-dashboard':
        return <UserDashboardPage />;
      case 'doctor-dashboard':
        return <DoctorDashboardPage />;
      case 'volunteer-dashboard':
        return <VolunteerDashboardPage />;
      case 'contact':
        return <ContactPage />;
      case 'auth':
        return <AuthPage />;
      default:
        return <HomePage />;
    }
  };

  return <MainLayout>{renderPage()}</MainLayout>;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <HealthStoreProvider>
      {showIntro && <IntroVideoOverlay onFinish={() => setShowIntro(false)} />}
      <PageRouter />
    </HealthStoreProvider>
  );
}
