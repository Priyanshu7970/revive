import React from 'react';
import { UserCheck, ArrowRight } from 'lucide-react';
import type { Dentist } from '../types/dental';
export interface SpecialistsSectionProps {
  dentists: Dentist[];
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const SpecialistsSection: React.FC<SpecialistsSectionProps> = ({
  dentists,
  onOpenBooking
}) => {
  return (
    <section id="specialists" className="py-20 sm:py-24 bg-[#EFF6FF]/60 border-y border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-[#0B4EA2] border border-blue-200">
            Clinical Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Meet Our Lead Dental Specialists
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Your smile is cared for by senior MDS post-graduate specialists with decades of
            combined surgical and aesthetic expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {dentists.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-md hover:shadow-xl transition-all flex flex-col sm:flex-row gap-6 items-start"
            >
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shrink-0 flex flex-col items-center justify-center text-white font-black text-2xl shadow-lg ${
                  doc.accentColor === 'blue'
                    ? 'bg-linear-to-br from-[#0B4EA2] to-[#083675]'
                    : 'bg-linear-to-br from-[#D92626] to-[#991B1B]'
                }`}
              >
                <span>{doc.initials}</span>
                <span className="text-[10px] font-bold tracking-widest uppercase opacity-85 mt-0.5">
                  MDS
                </span>
              </div>

              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <UserCheck className="w-3.5 h-3.5" />
                    {doc.dciReg}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-[#0B4EA2]">
                    {doc.experience}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-950">{doc.name}</h3>
                  <p className="text-sm font-bold text-[#D92626]">{doc.role}</p>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">{doc.qualifications}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{doc.specialtyNote}</p>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenBooking(`Consultation with ${doc.name}`)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B4EA2] hover:text-[#D92626] transition-colors cursor-pointer"
                  >
                    <span>
                      Book Consultation with {doc.name.split(' ')[0]} {doc.name.split(' ')[1]}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};