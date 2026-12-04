import { useEffect, useState } from "react";
import type { BookingFormData, ConfirmedBooking, TreatmentCategory } from "./types/dental";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TreatmentsSection } from "./components/Treatment";
import { SmilePreviewSection } from "./components/SmilePreview";
import { WhyUsSection } from "./components/WhyUs";
import { SpecialistsSection } from "./components/Specialist";
import { DENTISTS, FAQS, TESTIMONIALS, TREATMENTS } from "./data/dataDental";
import { TestimonialsAndFaq } from "./components/Testimonial";
import { CtaBannerSection } from "./components/CtaBanner";
import { FooterSection } from "./components/Footer";
import { FloatingActions } from "./components/FloatingAction";
import { BookingModal } from "./components/BookingModal";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<TreatmentCategory>('All');

  const tomorrowIso = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    treatment: 'Free Consultation & Digital Checkup',
    preferredDate: tomorrowIso,
    timeSlot: 'Morning (10 AM - 1 PM)',
    notes: ''
  });
  const [formError, setFormError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenBooking = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setFormData((prev) => ({ ...prev, treatment: treatmentTitle }));
    }
    setFormError('');
    setConfirmedBooking(null);
    setBookingModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleBookingSubmit = (e: React.FormEvent, source: 'inline' | 'modal') => {
    e.preventDefault();
    const cleanName = formData.fullName.trim();
    const cleanPhone = formData.phone.replace(/\s+/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[+]?[\d-]{10,15}$/.test(cleanPhone)) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.preferredDate) {
      setFormError('Please select a preferred appointment date.');
      return;
    }

    setFormError('');
    const randomCode = `VDC-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticket: ConfirmedBooking = {
      ...formData,
      fullName: cleanName,
      phone: cleanPhone,
      bookingId: randomCode,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConfirmedBooking(ticket);
    if (source === 'inline') {
      setBookingModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-950 font-sans antialiased selection:bg-[#0B4EA2] selection:text-white">
      <style>{`
        .bg-dot-grid {
          background-image: radial-gradient(rgba(11, 78, 162, 0.14) 1.25px, transparent 1.25px);
          background-size: 24px 24px;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float-slow {
          animation: floatSlow 4.5s ease-in-out infinite;
        }
      `}</style>

      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <Hero
          formData={formData}
          setFormData={setFormData}
          formError={formError}
          tomorrowIso={tomorrowIso}
          onOpenBooking={handleOpenBooking}
          onSubmitBooking={handleBookingSubmit}
        />

        <TreatmentsSection
          treatments={TREATMENTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenBooking={handleOpenBooking}
        />

        <SmilePreviewSection onOpenBooking={handleOpenBooking} />

        <WhyUsSection />

        <SpecialistsSection dentists={DENTISTS} onOpenBooking={handleOpenBooking} />

        <TestimonialsAndFaq testimonials={TESTIMONIALS} faqs={FAQS} />

        <CtaBannerSection onOpenBooking={handleOpenBooking} />
      </main>

      <FooterSection />

      <FloatingActions onOpenBooking={handleOpenBooking} />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        formData={formData}
        setFormData={setFormData}
        formError={formError}
        tomorrowIso={tomorrowIso}
        confirmedBooking={confirmedBooking}
        setConfirmedBooking={setConfirmedBooking}
        onSubmitBooking={handleBookingSubmit}
      />
    </div>
  );
}