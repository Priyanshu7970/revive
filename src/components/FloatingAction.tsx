import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';
export interface FloatingActionsProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
      <a
        href="https://wa.me/919823012345?text=Hello%20revival%20Dental%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/25 transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp Us</span>
      </a>

      <button
        onClick={() => onOpenBooking()}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D92626] hover:bg-[#B91C1C] text-white font-bold text-xs sm:text-sm shadow-xl shadow-red-950/25 transition-all cursor-pointer"
      >
        <Calendar className="w-4 h-4" />
        <span className="hidden sm:inline">Book Slot</span>
      </button>
    </div>
  );
};