import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AboutPage } from './pages/AboutPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PricingPage } from './pages/PricingPage';
import { ServicePage } from './pages/ServicePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { captureAdAttribution } from './utils/analytics';

function ScrollAndAttributionManager() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    captureAdAttribution();
  }, [search]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export function AppRoutes() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1d1b19]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hizmetler" element={<ServicesIndexPage />} />

          {/* Her Konu ve Google Ads Reklam Grubu İçin Ayrı Sayfalar */}
          <Route
            path="/lazer-epilasyon"
            element={<ServicePage serviceId="lazer-epilasyon" />}
          />
          <Route path="/cilt-bakimi" element={<ServicePage serviceId="cilt-bakimi" />} />
          <Route
            path="/bolgesel-incelme"
            element={<ServicePage serviceId="bolgesel-incelme" />}
          />
          <Route
            path="/kalici-makyaj"
            element={<ServicePage serviceId="kalici-makyaj" />}
          />
          <Route
            path="/protez-tirnak"
            element={<ServicePage serviceId="protez-tirnak" />}
          />
          <Route
            path="/kirpik-ve-kas-tasarimi"
            element={<ServicePage serviceId="kirpik-ve-kas-tasarimi" />}
          />
          <Route
            path="/tirnak-ve-kas-tasarimi"
            element={<Navigate to="/protez-tirnak" replace />}
          />

          {/* Kurumsal & Dönüşüm Sayfaları */}
          <Route path="/fiyat-listesi" element={<PricingPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/randevu" element={<AppointmentPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/kvkk" element={<LegalPage type="kvkk" />} />
          <Route path="/gizlilik-politikasi" element={<LegalPage type="privacy" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndAttributionManager />
      <AppRoutes />
    </BrowserRouter>
  );
}
