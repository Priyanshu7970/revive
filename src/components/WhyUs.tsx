import React from 'react';
import { Microscope, ShieldCheck, Sparkles, CreditCard, CheckCircle2 } from 'lucide-react';
import { clinicData } from '../data/dataDental';
export const WhyUsSection: React.FC = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-red-50 text-[#D92626] border border-red-200/70">
            The { clinicData.name} Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Why Families Trust { clinicData.name} Dental Clinic
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Combining hospital-grade infection control, 3D digital precision, and transparent
            patient care for stress-free dental visits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <div className="md:col-span-3 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-13 h-13 rounded-2xl bg-[#0B4EA2] text-white flex items-center justify-center mb-6 shadow-md shadow-blue-900/20">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-950 mb-2">
                Digital 3D X-Rays & Intraoral Optical Scanners
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                90% lower radiation digital RVG imaging and mess-free 3D optical impressions
                deliver pinpoint diagnostics and ultra-accurate zirconia crowns without gag-inducing
                putty trays.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0B4EA2]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Instant Chairside HD Screen Visualization</span>
            </div>
          </div>

          <div className="md:col-span-3 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-red-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-13 h-13 rounded-2xl bg-[#D92626] text-white flex items-center justify-center mb-6 shadow-md shadow-red-900/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-950 mb-2">
                7-Step European Class-B Autoclave Sterilization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every reusable instrument undergoes ultrasonic enzymatic bath cleaning and vacuum
                steam sterilization in individually barcoded pouches opened right in front of you.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#D92626]">
              <CheckCircle2 className="w-4 h-4" />
              <span>100% Single-Use Disposables & Spore-Tested Hygiene</span>
            </div>
          </div>

          <div className="md:col-span-3 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#0B4EA2] border border-blue-200/70 flex items-center justify-center mb-5">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-950 mb-2">
              Painless Laser & Computerized Anesthesia
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Soft-tissue diode lasers and micro-controlled numbing eliminate needle sting,
              bleeding, and sutures for anxious adults and kids alike.
            </p>
          </div>

          <div className="md:col-span-3 p-7 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#D92626] border border-red-200/70 flex items-center justify-center mb-5">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-950 mb-2">
              Transparent Digital Estimates & 0% EMI
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Receive an itemized treatment roadmap before starting, full cashless/reimbursement
              insurance paperwork, and 0% interest EMI options.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};