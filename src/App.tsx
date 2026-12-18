import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeCareProcessSection } from './components/HomeCareProcessSection';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { ServicesSection } from './components/ServicesSection';
import { serviceModalities } from './config/siteConfig';

export default function App() {
  const [selectedModalityId, setSelectedModalityId] = useState<string>(
    serviceModalities[0]?.id ?? 'a-definir'
  );
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const scrollToBooking = () => {
    const element = document.getElementById('agendamento');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectModality = (modalityId: string) => {
    setSelectedModalityId(modalityId);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#26332A]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B6623] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Ir para o conteúdo principal
      </a>

      <Header onNavigateToBooking={scrollToBooking} />

      <main id="conteudo-principal">
        <HeroSection onScheduleClick={scrollToBooking} />
        <AboutSection />
        <CertificationsSection />
        <ServicesSection onSelectModality={handleSelectModality} />
        <HomeCareProcessSection />
        <DifferentialsSection />
        <BookingSection
          selectedModalityId={selectedModalityId}
          onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)}
        />
        <ContactSection />
      </main>

      <Footer onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)} />

      <PrivacyPolicyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}
