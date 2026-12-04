import React from 'react';
import { X, CheckCircle2, AlertCircle, CalendarCheck } from 'lucide-react';
import type { BookingFormData, ConfirmedBooking } from '../types/dental';
import { clinicData, TREATMENTS } from '../data/dataDental';
export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: BookingFormData;
  setFormData: React.Dispatch<React.SetStateAction<BookingFormData>>;
  formError: string;
  tomorrowIso: string;
  confirmedBooking: ConfirmedBooking | null;
  setConfirmedBooking: React.Dispatch<React.SetStateAction<ConfirmedBooking | null>>;
  onSubmitBooking: (e: React.SubmitEvent, source: 'inline' | 'modal') => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  formData,
  setFormData,
  formError,
  tomorrowIso,
  confirmedBooking,
  setConfirmedBooking,
  onSubmitBooking
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-linear-to-r from-[#0B4EA2] to-[#083B7E] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
             { clinicData.name }
            </span>
            <h3 className="text-xl font-extrabold">
              {confirmedBooking ? 'Appointment Confirmed!' : 'Schedule Your Dental Visit'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
              <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-emerald-950">
                  We look forward to seeing you, {confirmedBooking.fullName}!
                </div>
                <div className="text-xs text-emerald-700 mt-0.5">
                  Confirmation details sent to <strong>{confirmedBooking.phone}</strong>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-blue-200 bg-[#EFF6FF]/60 p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-200/70 pb-2.5">
                <span className="text-xs font-semibold text-slate-500">Booking Reference</span>
                <span className="text-sm font-black text-[#0B4EA2] tracking-wider">
                  {confirmedBooking.bookingId}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Treatment</span>
                  <span className="font-bold text-slate-950">{confirmedBooking.treatment}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Date & Time</span>
                  <span className="font-bold text-slate-950">
                    {confirmedBooking.preferredDate} • {confirmedBooking.timeSlot.split(' ')[0]}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-bold text-sm bg-[#0B4EA2] text-white hover:bg-[#083B7E] transition-all cursor-pointer"
              >
                Done
              </button>
              <button
                onClick={() => setConfirmedBooking(null)}
                className="py-3 px-4 rounded-xl font-semibold text-sm border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => onSubmitBooking(e, 'modal')} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Patient Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  min={tomorrowIso}
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Treatment / Consultation Type
              </label>
              <select
                value={formData.treatment}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]"
              >
                <option value="Free Consultation & Digital Checkup">
                  Free Consultation & Digital Checkup
                </option>
                {TREATMENTS.map((t) => (
                  <option key={t.id} value={`${t.title} (${t.subtitle})`}>
                    {t.title} ({t.subtitle})
                  </option>
                ))}
                <option value="Consultation with Dr. Rajesh Sharma">
                  Consultation with Dr. Rajesh Sharma
                </option>
                <option value="Consultation with Dr. Sneha Deshmukh">
                  Consultation with Dr. Sneha Deshmukh
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Preferred Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { label: 'Morning', val: 'Morning (10 AM - 1 PM)' },
                    { label: 'Afternoon', val: 'Afternoon (1 PM - 5 PM)' },
                    { label: 'Evening', val: 'Evening (5 PM - 8 PM)' }
                  ] as const
                ).map((slot) => (
                  <button
                    key={slot.val}
                    type="button"
                    onClick={() => setFormData({ ...formData, timeSlot: slot.val })}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      formData.timeSlot === slot.val
                        ? 'bg-[#0B4EA2] border-[#0B4EA2] text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Optional Notes (e.g., tooth sensitivity, preferred doctor)
              </label>
              <input
                type="text"
                placeholder="Any specific symptom or request..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]"
              />
            </div>

            {formError && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D92626] bg-red-50 px-3 py-2 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-linear-to-r from-[#D92626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] shadow-lg shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Confirm Appointment</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};