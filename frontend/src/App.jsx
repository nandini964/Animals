import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar }                    from './components/Navbar';
import { HeroSection }               from './components/HeroSection';
import { StatsSection }              from './components/StatsSection';
import { FeaturedCategories }        from './components/FeaturedCategories';
import { HowItWorks }                from './components/HowItWorks';
import { MedicineCatalog }           from './components/MedicineCatalog';
import { DoctorConsultation }        from './components/DoctorConsultation';
import { LiveOrderTracker }          from './components/LiveOrderTracker';
import { PetHealthVault }            from './components/PetHealthVault';
import { Testimonials }              from './components/Testimonials';
import { OffersSubscriptionBanner }  from './components/OffersSubscriptionBanner';
import { AdminDashboard }            from './components/AdminDashboard';
import { DoctorDashboard }           from './components/DoctorDashboard';
import { DeliveryAgentDashboard }    from './components/DeliveryAgentDashboard';
import { AISymptomCheckerModal }     from './components/AISymptomCheckerModal';
import { EmergencyVetModal }         from './components/EmergencyVetModal';
import { CartModal }                 from './components/CartModal';
import { ReferralModal }             from './components/ReferralModal';
import { MobileBottomNav }           from './components/MobileBottomNav';
import { Footer }                    from './components/Footer';

/* ── Full Homepage ──────────────────────────────────────────────────── */
const HomePage = () => (
  <>
    <HeroSection />
    <StatsSection />
    <FeaturedCategories />
    <HowItWorks />
    <MedicineCatalog />
    <OffersSubscriptionBanner />
    <DoctorConsultation />
    <Testimonials />
  </>
);

/* ── Toast ──────────────────────────────────────────────────────────── */
const ToastBanner = ({ toast }) => {
  if (!toast) return null;
  const palette = {
    success: 'bg-emerald-500/95 border-emerald-400 text-white',
    error:   'bg-rose-500/95    border-rose-400    text-white',
    warning: 'bg-amber-500/95   border-amber-400   text-[#0B0F19]',
    info:    'bg-sky-500/95     border-sky-400     text-white',
  };
  return (
    <div className="fixed top-24 right-4 z-[70] max-w-xs pointer-events-none">
      <div className={`px-4 py-3 rounded-2xl border text-xs font-bold shadow-2xl backdrop-blur-md ${palette[toast.type] || palette.success}`}>
        {toast.message}
      </div>
    </div>
  );
};

/* ── Page Router ────────────────────────────────────────────────────── */
const AppContent = () => {
  const { activeTab, toast } = useApp();

  const pages = {
    'home':          <HomePage />,
    'store':         <MedicineCatalog />,
    'doctors':       <DoctorConsultation />,
    'pet-vault':     <PetHealthVault />,
    'tracking':      <LiveOrderTracker />,
    'admin':         <AdminDashboard />,
    'doctor-dash':   <DoctorDashboard />,
    'delivery-dash': <DeliveryAgentDashboard />,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-gray-100 selection:bg-[#E5B869] selection:text-[#0B0F19]">
      <ToastBanner toast={toast} />
      <Navbar />
      <main className="flex-grow pb-20 md:pb-0">
        {pages[activeTab] ?? <HomePage />}
      </main>

      {/* Global Modals */}
      <CartModal />
      <AISymptomCheckerModal />
      <EmergencyVetModal />
      <ReferralModal />

      {/* Mobile Nav & Footer */}
      <MobileBottomNav />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
