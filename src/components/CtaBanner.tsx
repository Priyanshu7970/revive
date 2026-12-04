
import React from 'react';
import { Calendar, Phone } from 'lucide-react';
export interface CtaBannerSectionProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-16 bg-linear-to-r from-[#0B4EA2] via-[#094087] to-[#083169] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 relative">
        <div className="space-y-2 text-center lg:text-left max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ready for a Healthier, Pain-Free Smile?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base">
            Schedule your consultation today and receive a complimentary digital intraoral camera
            checkup with our senior MDS specialists.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0">
          <button
            onClick={() => onOpenBooking()}
            className="px-7 py-4 rounded-2xl font-bold text-sm bg-[#D92626] hover:bg-[#B91C1C] text-white shadow-xl transition-all flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Visit Online</span>
          </button>
          <a
            href="tel:+919823012345"
            className="px-6 py-4 rounded-2xl font-bold text-sm bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call +91 98230 12345</span>
          </a>
        </div>
      </div>
    </section>
  );
};