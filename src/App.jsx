import { useState } from 'react';
import Header from './components/header';
import HeroSection from './components/herosection';
import ServiceSection from './components/servicesection';
import AboutSection from './components/aboutsection';
import IndustriesSection from './components/industriessection';
import TaxCalculator from './components/taxcalculator';
import WorkflowSection from './components/workflowsection';
import TestimonialsSection from './components/testimonialssection';
import ContactSection from './components/contactsection';
import Footer from './components/footer';
import ConsultationDialog from './components/consultationdialog';
import TaxCalendarDialog from './components/taxcalendardialog';

/**
 * Root application component for Dipak Jadhav & Associates modeled on the reference CA practice layout.
 */
export default function App() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleBookConsultation = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setConsultOpen(true);
  };

  return (
    <>
      <Header
        onBookConsultation={handleBookConsultation}
        onOpenCalendar={() => setCalendarOpen(true)}
      />
      <main>
        <HeroSection onBookConsultation={handleBookConsultation} />
        <ServiceSection onBookConsultation={handleBookConsultation} />
        <AboutSection onBookConsultation={handleBookConsultation} />
        <IndustriesSection onBookConsultation={handleBookConsultation} />
        <TaxCalculator onBookConsultation={handleBookConsultation} />
        <WorkflowSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer onOpenCalendar={() => setCalendarOpen(true)} />
      <ConsultationDialog
        isOpen={consultOpen}
        selectedService={selectedService}
        onClose={() => setConsultOpen(false)}
      />
      <TaxCalendarDialog
        isOpen={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        onBookConsultation={handleBookConsultation}
      />
    </>
  );
}
