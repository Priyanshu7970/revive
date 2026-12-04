import { AlertCircle, ArrowRight, Award, CalendarCheck, ShieldCheck, Sparkles, Star, Stethoscope } from "lucide-react";
import type { BookingFormData } from "../types/dental";
import { clinicData, TREATMENTS } from "../data/dataDental";

export interface HeroSectionProps {
  formData: BookingFormData;
  setFormData: React.Dispatch<React.SetStateAction<BookingFormData>>;
  formError: string;
  tomorrowIso: string;
  onOpenBooking: (treatmentTitle?: string) => void;
  onSubmitBooking: (e: React.SubmitEvent, source: 'inline' | 'modal') => void;
}

export const Hero: React.FC<HeroSectionProps> = ({
  formData,
  setFormData,
  formError,
  tomorrowIso,
  onOpenBooking,
  onSubmitBooking
}) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-linear-to-b from-[#F8FAFC] via-[#EFF6FF]/75 to-white pt-10 pb-20 sm:pt-16 sm:pb-28 border-b border-slate-200/70"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-70 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-136 h-136 rounded-full bg-linear-to-tr from-[#0B4EA2]/15 to-sky-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#D92626]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Hero Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-blue-200/80 shadow-xs text-xs sm:text-sm font-bold text-[#0B4EA2]">
              <span className="flex h-2 w-2 rounded-full bg-[#D92626]" />
              <span>ISO-Certified Multi-Specialty Dental & Implant Center</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-black tracking-tight text-slate-950 leading-[1.08]">
              Advanced, Pain-Free Dentistry for Your{' '}
              <span className="bg-linear-to-r from-[#0B4EA2] via-[#0284C7] to-[#0B4EA2] bg-clip-text text-transparent">
                Healthiest Smile
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Welcome to <strong className="font-bold text-slate-900">{ clinicData.name } Dental Clinic</strong>
              —where 3D intraoral scanners, single-sitting painless root canals, and European
              Class-B sterilization come together for stress-free family care.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={() => onOpenBooking('Free Consultation & Digital Checkup')}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold text-white bg-linear-to-r from-[#D92626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] shadow-xl shadow-red-600/20 hover:shadow-2xl transition-all cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#smile-preview"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-base font-bold text-slate-800 bg-white/95 backdrop-blur-md hover:bg-white border border-slate-200/90 hover:border-[#0B4EA2] shadow-xs transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#0B4EA2]" />
                <span>Try Smile Simulator</span>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3">
              <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/60">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">4.9★ Google Rating</div>
                  <div className="text-xs font-medium text-slate-500">1,200+ Happy Patients</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0B4EA2] flex items-center justify-center shrink-0 border border-blue-200/60">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">15+ Years Legacy</div>
                  <div className="text-xs font-medium text-slate-500">MDS Specialist Team</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">100% Sterilized</div>
                  <div className="text-xs font-medium text-slate-500">Class-B Autoclave</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Priority Appointment Card */}
          <div className="lg:col-span-5 relative space-y-5">
            <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-200/80 absolute -top-5 -right-3 z-10 animate-float-slow">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <div>
                <div className="text-xs font-extrabold text-slate-900">Same-Day Slots Open</div>
                <div className="text-[11px] font-medium text-slate-500">Zero-Waiting Priority Desk</div>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-xl rounded-4xl shadow-[0_20px_50px_rgba(11,78,162,0.14)] border border-slate-200/90 overflow-hidden">
              <div className="bg-linear-to-r from-[#0B4EA2] via-[#09428B] to-[#083675] px-6 py-5 text-white relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
                <div className="flex items-center justify-between relative">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-sky-200">
                      Priority Appointment Desk
                    </span>
                    <h2 className="text-xl font-extrabold mt-0.5">Book Your Dental Visit</h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <Stethoscope className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              <form onSubmit={(e) => onSubmitBooking(e, 'inline')} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Rohan Deshpande"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2] focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={tomorrowIso}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Select Treatment / Concern
                  </label>
                  <select
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2] transition-all"
                  >
                    <option value="Free Consultation & Digital Checkup">
                      Free Consultation & Digital Checkup
                    </option>
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title} ({t.subtitle})
                      </option>
                    ))}
                    <option value="Emergency Toothache Relief">Emergency Toothache Relief</option>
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
                            ? 'bg-[#0B4EA2] border-[#0B4EA2] text-white shadow-xs'
                            : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-white'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#D92626] bg-red-50 px-3.5 py-2.5 rounded-xl border border-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-linear-to-r from-[#0B4EA2] to-[#083B7E] hover:from-[#083B7E] hover:to-[#062B5C] shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Confirm Instant Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center font-medium text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Zero booking fees • Instant Digital Pass & WhatsApp alert</span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};